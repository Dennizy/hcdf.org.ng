// Reads every CMS file in /content and writes public/content.json (the site reads only this file).
const fs = require('fs'), path = require('path');
const root = p => path.join(__dirname, '..', p);
const list = dir => fs.existsSync(root(dir))
  ? fs.readdirSync(root(dir)).filter(f => f.endsWith('.json')).sort().map(f => ({
      slug: f.replace(/\.json$/, ''),
      ...JSON.parse(fs.readFileSync(root(dir + '/' + f), 'utf8'))
    })) : [];
const settings = {};
list('content/settings').forEach(s => { const { slug, ...rest } = s; settings[slug] = rest; });
const upcoming = list('content/upcoming').sort((a, b) => String(a.date).localeCompare(String(b.date)) || a.slug.localeCompare(b.slug));
const activities = list('content/activities').sort((a, b) => String(b.date).localeCompare(String(a.date)));
// Only approved testimonies are ever written to the public file.
const testimonies = list('content/testimonies')
  .filter(t => t.approved === true)
  .map(({ name, testimony, photo, slug }) => ({ slug, name, testimony, photo: photo || '' }));
fs.writeFileSync(root('public/content.json'), JSON.stringify({ settings, upcoming, activities, testimonies }));
console.log(`content.json built: ${upcoming.length} upcoming, ${activities.length} activities, ${testimonies.length} approved testimonies`);
