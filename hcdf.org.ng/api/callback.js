// Step 2: GitHub returns here with a code. We swap it for a token and hand it to the CMS window.
module.exports = async (req, res) => {
  const { code, state } = req.query;
  const m = (req.headers.cookie || '').match(/oauth_state=([a-f0-9]+)/);
  let status = 'success', content;
  try {
    if (!code || !m || m[1] !== state) throw new Error('Login check failed. Close this window and try again.');
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client_id: process.env.OAUTH_CLIENT_ID, client_secret: process.env.OAUTH_CLIENT_SECRET, code })
    });
    const d = await r.json();
    if (!d.access_token) throw new Error(d.error_description || 'GitHub did not return a token.');
    content = { token: d.access_token, provider: 'github' };
  } catch (e) { status = 'error'; content = { message: e.message }; }
  const msg = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`).replace(/</g, '\\u003c');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html><body><script>(function(){function r(e){window.opener.postMessage(${msg},e.origin);window.removeEventListener('message',r)}window.addEventListener('message',r);window.opener.postMessage('authorizing:github','*')})()</script></body>`);
};
