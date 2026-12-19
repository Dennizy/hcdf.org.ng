export default async function handler(req, res) {
  const client_id = process.env.GITHUB_OAUTH_CLIENT_ID;
  const client_secret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  const { code } = req.query;
  if (!code) {
    const url = https://github.com/login/oauth/authorize?client_id=${client_id}&scope=repo,user;
    return res.redirect(url);
  }
  const r = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ client_id, client_secret, code }),
  });
  const data = await r.json();
  const token = data.access_token;
  const html = <script>window.opener.postMessage('authorization:github:success:{"token":"${token}","provider":"github"}', '*'); window.close();</script>;
  res.setHeader('Content-Type', 'text/html');
  return res.send(html);
}
