export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (!code) {
    const authUrl = new URL("https://github.com/login/oauth/authorize");
    authUrl.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
    authUrl.searchParams.set("redirect_uri", `${url.origin}/api/auth`);
    authUrl.searchParams.set("scope", "public_repo");
    return Response.redirect(authUrl.toString(), 302);
  }

  const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const data = await tokenRes.json();
  const token = data.access_token || "";

  const html = `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="utf-8"><title>Авторизация...</title></head>
<body style="background:#05070d;color:#d4af6a;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;">
<script>
  const token = ${JSON.stringify(token)};
  if (token) {
    localStorage.setItem("ej_gh_token", token);
  }
  window.location.replace("/constellations");
</script>
<p>Синхронизация с архивом...</p>
</body>
</html>`;

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}