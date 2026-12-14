export const handler = async (event) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "text/html; charset=utf-8" },
      body: "Ошибка конфигурации: не заданы GITHUB_CLIENT_ID или GITHUB_CLIENT_SECRET в настройках Netlify."
    };
  }

  const host = event.headers["x-forwarded-host"] || event.headers.host;
  const proto = event.headers["x-forwarded-proto"] || "https";
  const redirectUri = `${proto}://${host}/api/auth`;
  const code = event.queryStringParameters && event.queryStringParameters.code;

  // 1. Начало входа — перенаправляем на GitHub OAuth
  if (!code) {
    const githubAuthUrl =
      `https://github.com/login/oauth/authorize` +
      `?client_id=${encodeURIComponent(clientId)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&scope=${encodeURIComponent("public_repo read:user")}`;

    return {
      statusCode: 302,
      headers: { Location: githubAuthUrl },
      body: ""
    };
  }

  // 2. Возврат с кодом от GitHub — меняем code на токен
  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: redirectUri
      })
    });

    const data = await tokenRes.json();

    if (!data.access_token) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "text/html; charset=utf-8" },
        body: `Не удалось получить токен GitHub: ${data.error_description || data.error || "неизвестная ошибка"}. <a href="/">На главную</a>`
      };
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
      body: `<!doctype html>
<html lang="ru">
<head><meta charset="utf-8"><title>Вход выполнен</title></head>
<body style="background:#0b0e17;color:#e8e4d9;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;">
  <div>Авторизация завершена, перенаправление...</div>
  <script>
    localStorage.setItem("ej_gh_token", ${JSON.stringify(data.access_token)});
    window.location.replace("/sections");
  </script>
</body>
</html>`
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "text/html; charset=utf-8" },
      body: `Ошибка сервера авторизации: ${err.message}`
    };
  }
};