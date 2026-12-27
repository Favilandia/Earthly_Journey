const OWNER = "Favilandia";
const REPO = "Earthly_Journey";
const SCHEMA_TITLE = "__sections_schema__";
const RESERVED_TITLES = new Set([
  "__sections_schema__",
  "__user_presence__",
  "__constellation_meta__"
]);

function jsonResp(statusCode, obj) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(obj)
  };
}

async function ghGraphQL(token, query, variables = {}) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ query, variables })
  });
  const json = await res.json();
  if (!res.ok || json.errors) {
    const msg = (json.errors && json.errors[0] && json.errors[0].message) || `GitHub HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json.data;
}

async function fetchOwnerSchema(ownerToken) {
  let cursor = null;
  let hasNextPage = true;
  while (hasNextPage) {
    const data = await ghGraphQL(
      ownerToken,
      `query($owner: String!, $repo: String!, $cursor: String) {
        repository(owner: $owner, name: $repo) {
          discussions(first: 100, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}) {
            pageInfo { hasNextPage endCursor }
            nodes { title body author { login } }
          }
        }
      }`,
      { owner: OWNER, repo: REPO, cursor }
    );
    const conn = data.repository.discussions;
    for (const node of conn.nodes || []) {
      const authorLogin = node.author ? String(node.author.login || "").toLowerCase() : "";
      if (node.title === SCHEMA_TITLE && authorLogin === OWNER.toLowerCase()) {
        try {
          const parsed = JSON.parse(node.body || "{}");
          return {
            admins: Array.isArray(parsed.admins) ? parsed.admins : [],
            lockedDocs: Array.isArray(parsed.lockedDocs) ? parsed.lockedDocs : [],
            banned: Array.isArray(parsed.banned) ? parsed.banned : []
          };
        } catch (e) {
          return { admins: [], lockedDocs: [], banned: [] };
        }
      }
    }
    hasNextPage = conn.pageInfo.hasNextPage;
    cursor = conn.pageInfo.endCursor;
  }
  return { admins: [], lockedDocs: [], banned: [] };
}

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResp(405, { error: "Method not allowed" });
  }

  const ownerToken = process.env.GITHUB_OWNER_TOKEN;
  if (!ownerToken) {
    return jsonResp(500, {
      error: "На сервере не задана переменная GITHUB_OWNER_TOKEN в настройках Netlify."
    });
  }

  const authHeader = event.headers.authorization || event.headers.Authorization || "";
  const userToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!userToken) {
    return jsonResp(401, { error: "Требуется авторизация через GitHub." });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch (e) {
    return jsonResp(400, { error: "Некорректный JSON-запрос." });
  }

  // 1. Проверяем реальный логин вызывающего по его GitHub токену
  let callerLogin = "";
  try {
    const userRes = await fetch("https://api.github.com/user", {
      headers: {
        "Authorization": `Bearer ${userToken}`,
        "Accept": "application/vnd.github+json"
      }
    });
    if (!userRes.ok) {
      return jsonResp(401, { error: "Недействительный токен GitHub." });
    }
    const userData = await userRes.json();
    callerLogin = String(userData.login || "").trim();
  } catch (err) {
    return jsonResp(502, { error: "Не удалось проверить токен через GitHub." });
  }

  if (!callerLogin) {
    return jsonResp(401, { error: "Не удалось определить пользователя GitHub." });
  }

  // 2. Загружаем схему прав владельца
  let schema;
  try {
    schema = await fetchOwnerSchema(ownerToken);
  } catch (err) {
    return jsonResp(502, { error: "Ошибка загрузки прав с GitHub: " + err.message });
  }

  const callerLower = callerLogin.toLowerCase();
  const isOwner = callerLower === OWNER.toLowerCase();
  const isAdmin = isOwner || schema.admins.some(a => String(a || "").toLowerCase() === callerLower);
  const isBanned = !isOwner && schema.banned.some(b => String(b || "").toLowerCase() === callerLower);

  if (!isAdmin || isBanned) {
    return jsonResp(403, { error: "Недостаточно прав." });
  }

  const lockedDocs = new Set(schema.lockedDocs.map(id => String(id || "").trim()).filter(Boolean));
  const action = String(payload.action || "").trim();
  const docId = String(payload.docId || "").trim();

  if (!docId) {
    return jsonResp(400, { error: "Не указан идентификатор записи (docId)." });
  }

  // 3. Жёсткая серверная проверка коронки владельца
  if (!isOwner && lockedDocs.has(docId)) {
    return jsonResp(403, { error: "Недостаточно прав." });
  }

  try {
    if (action === "updateDiscussion") {
      const title = String(payload.title || "").trim();
      const body = String(payload.body || "");
      if (!title) return jsonResp(400, { error: "Пустой заголовок записи." });
      if (RESERVED_TITLES.has(title)) {
        return jsonResp(403, { error: "Этот заголовок зарезервирован системой." });
      }
      const data = await ghGraphQL(
        ownerToken,
        `mutation($id: ID!, $title: String!, $body: String!) {
          updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) {
            discussion { id }
          }
        }`,
        { id: docId, title, body }
      );
      return jsonResp(200, { ok: true, data });
    }

    if (action === "deleteDiscussion") {
      const check = await ghGraphQL(
        ownerToken,
        `query($id: ID!) { node(id: $id) { ... on Discussion { title } } }`,
        { id: docId }
      );
      const currentTitle = check && check.node ? String(check.node.title || "") : "";
      if (RESERVED_TITLES.has(currentTitle)) {
        return jsonResp(403, { error: "Системную запись нельзя удалить через прокси." });
      }
      const data = await ghGraphQL(
        ownerToken,
        `mutation($id: ID!) {
          deleteDiscussion(input: {id: $id}) { clientMutationId }
        }`,
        { id: docId }
      );
      return jsonResp(200, { ok: true, data });
    }

    if (action === "addComment") {
      const body = String(payload.body || "");
      const data = await ghGraphQL(
        ownerToken,
        `mutation($discussionId: ID!, $body: String!) {
          addDiscussionComment(input: {discussionId: $discussionId, body: $body}) {
            comment { id }
          }
        }`,
        { discussionId: docId, body }
      );
      return jsonResp(200, { ok: true, data });
    }

    if (action === "updateComment") {
      const commentId = String(payload.commentId || "").trim();
      const body = String(payload.body || "");
      if (!commentId) return jsonResp(400, { error: "Не указан commentId." });
      const data = await ghGraphQL(
        ownerToken,
        `mutation($id: ID!, $body: String!) {
          updateDiscussionComment(input: {commentId: $id, body: $body}) {
            comment { id }
          }
        }`,
        { id: commentId, body }
      );
      return jsonResp(200, { ok: true, data });
    }

    if (action === "deleteComment") {
      const commentId = String(payload.commentId || "").trim();
      if (!commentId) return jsonResp(400, { error: "Не указан commentId." });
      const data = await ghGraphQL(
        ownerToken,
        `mutation($id: ID!) {
          deleteDiscussionComment(input: {id: $id}) { clientMutationId }
        }`,
        { id: commentId }
      );
      return jsonResp(200, { ok: true, data });
    }

    return jsonResp(400, { error: `Неизвестное действие: ${action}` });
  } catch (err) {
    return jsonResp(500, { error: err.message || "Ошибка выполнения операции на GitHub." });
  }
};
