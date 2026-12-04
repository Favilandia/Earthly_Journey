---
title: Земной путь — Исследовательский архив
---

<div class="ej-hero">
<div class="ej-bg"></div>
<a href="/sections" class="ej-burger" aria-label="Открыть разделы" title="Разделы архива">
<span></span>
<span></span>
<span></span>
</a>
<main class="ej-content">
<svg class="ej-astrolabe" viewBox="0 0 960 820" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="ejRingMain" cx="50%" cy="42%" r="52%">
<stop offset="0%" stop-color="#f7dca0" stop-opacity="0.95"/>
<stop offset="55%" stop-color="#c9a263" stop-opacity="0.45"/>
<stop offset="100%" stop-color="#8c6d3b" stop-opacity="0.08"/>
</radialGradient>
<radialGradient id="ejRingSoft" cx="50%" cy="45%" r="50%">
<stop offset="0%" stop-color="#f5d593" stop-opacity="0.6"/>
<stop offset="65%" stop-color="#b89968" stop-opacity="0.22"/>
<stop offset="100%" stop-color="#b89968" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ejBeamGrad" x1="480" y1="-160" x2="480" y2="95" gradientUnits="userSpaceOnUse">
<stop offset="0%" stop-color="#fff6db" stop-opacity="0.35"/>
<stop offset="60%" stop-color="#fff0c2" stop-opacity="0.95"/>
<stop offset="100%" stop-color="#f5d593" stop-opacity="1"/>
</linearGradient>
<radialGradient id="ejStarHalo" cx="50%" cy="50%" r="50%">
<stop offset="0%" stop-color="#fff3cf" stop-opacity="0.75"/>
<stop offset="45%" stop-color="#e5bd73" stop-opacity="0.22"/>
<stop offset="100%" stop-color="#e5bd73" stop-opacity="0"/>
</radialGradient>
<filter id="ejGlow" x="-40%" y="-40%" width="180%" height="180%">
<feGaussianBlur stdDeviation="3.5" result="blur"/>
<feMerge>
<feMergeNode in="blur"/>
<feMergeNode in="SourceGraphic"/>
</feMerge>
</filter>
</defs>
<line x1="480" y1="-160" x2="480" y2="95" stroke="url(#ejBeamGrad)" stroke-width="1.8"/>
<circle cx="480" cy="95" r="46" fill="url(#ejStarHalo)"/>
<circle cx="480" cy="425" r="330" stroke="url(#ejRingMain)" stroke-width="1.15"/>
<circle cx="480" cy="425" r="296" stroke="url(#ejRingSoft)" stroke-width="0.65" stroke-dasharray="2 6"/>
<ellipse cx="480" cy="425" rx="395" ry="260" transform="rotate(-24 480 425)" stroke="url(#ejRingSoft)" stroke-width="0.85"/>
<ellipse cx="480" cy="425" rx="395" ry="260" transform="rotate(24 480 425)" stroke="url(#ejRingSoft)" stroke-width="0.85"/>
<g transform="translate(480, 95)" filter="url(#ejGlow)">
<path d="M0 -34 L4 -6 L34 0 L4 6 L0 34 L-4 6 L-34 0 L-4 -6 Z" fill="#fff0c4"/>
<path d="M0 -18 L3 -3 L18 0 L3 3 L0 18 L-3 3 L-18 0 L-3 -3 Z" transform="rotate(45)" fill="#d4af6a"/>
</g>
<g filter="url(#ejGlow)">
<circle cx="194" cy="260" r="2.6" fill="#f7dca0"/>
<circle cx="766" cy="260" r="2.6" fill="#f7dca0"/>
<circle cx="152" cy="390" r="2.2" fill="#e5c17b"/>
<circle cx="808" cy="390" r="2.2" fill="#e5c17b"/>
<circle cx="215" cy="565" r="2" fill="#c9a263" opacity="0.85"/>
<circle cx="745" cy="565" r="2" fill="#c9a263" opacity="0.85"/>
<path d="M168 318 L170 324 L176 326 L170 328 L168 334 L166 328 L160 326 L166 324 Z" fill="#f7dca0"/>
<path d="M792 318 L794 324 L800 326 L794 328 L792 334 L790 328 L784 326 L790 324 Z" fill="#f7dca0"/>
</g>
</svg>
<div class="ej-title-wrap">
<span class="ej-line"></span>
<h1 class="ej-title">Земной путь</h1>
<span class="ej-line"></span>
</div>
<div class="ej-subtitle">ИССЛЕДОВАТЕЛЬСКИЙ АРХИВ</div>
<div class="ej-text">
<p>Земной путь — это живой архив воспоминаний, знаний,<br>опыта и гипотез о мире Звёздных.</p>
<p>Здесь мы собираем любые свидетельства: личные истории,<br>наблюдения, практики, исследования и размышления.<br>Сопоставляем, обсуждаем, находим пересечения<br>и постепенно формируем более цельную картину.</p>
<p>Мы рассматриваем магию как область исследования —<br>со своими закономерностями, методами и открытыми вопросами.<br>Мы не ищем единственно верной версии, а изучаем, сравниваем<br>и сохраняем многообразие взглядов.</p>
</div>
<div class="ej-small-star">✦</div>
<a href="/sections" class="ej-cta">
<span>ПЕРЕЙТИ К РАЗДЕЛАМ</span>
<span class="ej-arrow">→</span>
</a>
</main>
</div>
<script>
(function() {
  const OWNER = "Favilandia";
  const REPO = "Earthly_Journey";
  const PRESENCE_TITLE = "__user_presence__";
  const PREFERRED_CATEGORIES = ["Разделы", "Созвездия", "General"];

  async function pingHomePresence() {
    const token = localStorage.getItem("ej_gh_token");
    if (!token) return;
    try {
      const uRes = await fetch("https://api.github.com/user", {
        headers: { "Authorization": "Bearer " + token }
      });
      if (!uRes.ok) return;
      const user = await uRes.json();

      const gqlRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
          query: `
            query($owner: String!, $repo: String!) {
              repository(owner: $owner, name: $repo) {
                id
                discussionCategories(first: 20) { nodes { id name } }
                discussions(first: 100, orderBy: {field: UPDATED_AT, direction: DESC}) {
                  nodes { id title author { login } }
                }
              }
            }
          `,
          variables: { owner: OWNER, repo: REPO }
        })
      });
      const json = await gqlRes.json();
      if (!json.data) return;

      const repo = json.data.repository;
      const existing = repo.discussions.nodes.find(
        d => d.title === PRESENCE_TITLE && d.author && d.author.login.toLowerCase() === user.login.toLowerCase()
      );
      const nowIso = new Date().toISOString();

      if (existing) {
        await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
          body: JSON.stringify({
            query: `mutation($id: ID!, $title: String!, $body: String!) {
              updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } }
            }`,
            variables: { id: existing.id, title: PRESENCE_TITLE, body: nowIso }
          })
        });
      } else {
        let catId = null;
        for (const pref of PREFERRED_CATEGORIES) {
          const found = repo.discussionCategories.nodes.find(c => c.name === pref);
          if (found) { catId = found.id; break; }
        }
        if (!catId && repo.discussionCategories.nodes.length > 0) {
          catId = repo.discussionCategories.nodes[0].id;
        }
        if (!catId) return;
        await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
          body: JSON.stringify({
            query: `mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) {
              createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id } }
            }`,
            variables: { repoId: repo.id, catId, title: PRESENCE_TITLE, body: nowIso }
          })
        });
      }
    } catch (e) {}
  }

  document.addEventListener("nav", pingHomePresence);
  if (document.readyState !== "loading") pingHomePresence();
  else document.addEventListener("DOMContentLoaded", pingHomePresence);
})();
</script>