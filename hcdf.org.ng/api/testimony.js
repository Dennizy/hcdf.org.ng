// Saves a visitor testimony into the repo as content/testimonies/*.json with approved:false.
// It stays hidden until you switch Approved to Yes in the CMS.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } } b = b || {};
  if (b.website) return res.status(200).json({ ok: true }); // honeypot for bots
  const name = String(b.name || '').trim().slice(0, 80);
  const testimony = String(b.testimony || '').trim().slice(0, 1200);
  if (name.length < 2 || testimony.length < 10) return res.status(400).json({ error: 'Please enter your name and a longer testimony.' });
  const { GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH = 'main' } = process.env;
  if (!GITHUB_TOKEN || !GITHUB_REPO) return res.status(500).json({ error: 'Testimony saving is not set up yet.' });
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'visitor';
  const file = `content/testimonies/${Date.now()}-${slug}.json`;
  const body = JSON.stringify({ name, testimony, photo: '', approved: false, submitted: new Date().toISOString() }, null, 2);
  const r = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${file}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'hcdf-site' },
    body: JSON.stringify({ message: `New testimony from ${name} (pending approval)`, content: Buffer.from(body).toString('base64'), branch: GITHUB_BRANCH })
  });
  if (!r.ok) return res.status(502).json({ error: 'Could not save your testimony. Please try again later.' });
  res.status(200).json({ ok: true });
};
