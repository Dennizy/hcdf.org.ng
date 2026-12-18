// Step 1 of GitHub login for Decap CMS: send the editor to GitHub.
const crypto = require('crypto');
module.exports = (req, res) => {
  const state = crypto.randomBytes(16).toString('hex');
  res.setHeader('Set-Cookie', `oauth_state=${state}; HttpOnly; Secure; Path=/; SameSite=Lax; Max-Age=600`);
  const url = 'https://github.com/login/oauth/authorize?' + new URLSearchParams({
    client_id: process.env.OAUTH_CLIENT_ID || '', scope: 'repo,user', state
  });
  res.redirect(302, url);
};
