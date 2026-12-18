(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = {
  pin: '<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z"/>',
  mail: '<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2z"/><path d="M3 7l9 6l9-6"/>',
  phone: '<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5-2.5l5 2v4a2 2 0 0 1-2 2a16 16 0 0 1-15-15a2 2 0 0 1 2-2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6l-6 6"/>', check: '<path d="M5 12l5 5l10-10"/>',
  clock: '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0"/><path d="M12 7v5l3 3"/>',
  chev: '<path d="M6 9l6 6l6-6"/>', left: '<path d="M15 6l-6 6l6 6"/>', right: '<path d="M9 6l6 6l-6 6"/>',
  doc: '<path d="M5 3h14v18l-3-2l-2 2l-2-2l-2 2l-2-2l-3 2z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  scale: '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  search: '<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0M21 21l-6-6"/>',
  heart: '<path d="M19.5 12.572l-7.5 7.428l-7.5-7.428a5 5 0 1 1 7.5-6.566a5 5 0 1 1 7.5 6.572"/>',
  ban: '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M5.7 5.7l12.6 12.6"/>',
  gem: '<path d="M6 4h12l3 5l-9 11l-9-11zM3 9h18M12 20L9 9l3-5l3 5z"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 5.5v-2a1.5 1.5 0 1 1 3 0V12M14 5.5a1.5 1.5 0 0 1 3 0V12M17 7.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2a6 6 0 0 1-4.5-2L3 14.5a1.5 1.5 0 0 1 2.5-1.6L8 15.5"/>',
  share: '<path d="M6 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M9.7 11l4.6-4M9.7 13l4.6 4"/>',
  facebook: '<path d="M7 10v4h3v7h4v-7h3l1-4h-4v-2a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2h-3"/>',
  linkedin: '<path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4z"/>',
  twitter: '<path d="M22 4.01c-1 .49-1.98.689-3 .99c-1.121-1.265-2.783-1.335-4.38-.737s-2.643 2.06-2.62 3.737v1c-3.245.083-6.135-1.395-8-4c0 0-4.182 7.433 4 11c-1.872 1.247-3.739 2.088-6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753c-.002-.249 1.51-2.772 1.818-4.013z"/>',
  youtube: '<path d="M2 8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-12a4 4 0 0 1-4-4z"/><path d="M10 9l5 3l-5 3z"/>',
  instagram: '<path d="M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0M16.5 7.5v.01"/>',
  whatsapp: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9"/><path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.arrow}</svg>`;
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dp = d => { const [y, m, dd] = String(d).slice(0, 10).split('-').map(Number); return { y, m, d: dd }; };
const fdate = d => { const p = dp(d); return p.m ? `${p.d} ${MON[p.m - 1]} ${p.y}` : ''; };
const badge = d => { const p = dp(d); return `<div class="badge">${p.d}<small>${MON[p.m - 1] || ''}</small></div>`; };
const clean = v => (String(v || '').startsWith('TODO') ? '' : v || '');
function md(t) {
  const L = (t || '').replace(/\r/g, '').split('\n'); let o = '', p = [], ls = null;
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const fp = () => { if (p.length) { o += '<p>' + inl(p.join(' ')) + '</p>'; p = []; } };
  const fl = () => { if (ls) { o += `<${ls.tag}>` + ls.a.map(i => '<li>' + inl(i.t) + (i.s.length ? '<ul>' + i.s.map(x => '<li>' + inl(x) + '</li>').join('') + '</ul>' : '') + '</li>').join('') + `</${ls.tag}>`; ls = null; } };
  for (const line of L) {
    const m = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (m) { fp(); if (!m[1].length) { const tag = /\d/.test(m[2]) ? 'ol' : 'ul'; if (!ls || ls.tag !== tag) { fl(); ls = { tag, a: [] }; } ls.a.push({ t: m[3], s: [] }); } else if (ls && ls.a.length) ls.a[ls.a.length - 1].s.push(m[3]); continue; }
    if (!line.trim()) { fp(); fl(); continue; }
    fl(); const h = line.match(/^#{1,3}\s+(.*)/); if (h) { fp(); o += '<h3>' + inl(h[1]) + '</h3>'; continue; }
    p.push(line.trim());
  }
  fp(); fl(); return o;
}
const NAV = [['Home', '/', 'home'], ['About Us', '/about', 'about'], ['Project', '/projects', 'project'], ['Events', '#', 'events', [['Upcoming Events', '/events'], ['Press Releases', '/press']]], ['Contact', '/contact', 'contact']];
const page = document.body.dataset.page, navKey = document.body.dataset.nav;
let D;
const social = () => (D.settings.site.social || []).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}">${ic(s.name)}</a>`).join('');
const wa = () => D.settings.whatsapp;
function waBand(cls = '') {
  const w = wa();
  return `<div class="wab rv ${cls}"><div><h3>${esc(w.button_text)}</h3><p>Follow our channel to get instant updates on activities, outreaches and donations. No spam.</p></div><a class="btn wa" href="${esc(w.channel_link)}" target="_blank" rel="noopener">${ic('whatsapp')} ${esc(w.button_text)}</a></div>`;
}
function header() {
  const items = NAV.map(([t, h, k, sub]) => sub
    ? `<div class="dd"><a href="/events" class="${navKey === k ? 'on' : ''}">${t} ${ic('chev')}</a><div class="menu">${sub.map(([a, b]) => `<a href="${b}">${a}</a>`).join('')}</div></div>`
    : `<a href="${h}" class="${navKey === k ? 'on' : ''}">${t}</a>`).join('');
  $('#hdr').innerHTML = `<header class="hdr"><div class="wrap"><a class="logo" href="/" aria-label="HCDF home"><img src="/images/logo.png" alt="HCDF logo"></a><button class="burger" aria-label="Menu">&#9776;</button><nav class="nav">${items}<a class="btn" href="/donate">DONATE</a></nav></div></header>`;
  const h = $('.hdr'), n = $('.nav');
  $('.burger').onclick = () => n.classList.toggle('open');
  addEventListener('scroll', () => h.classList.toggle('sc', scrollY > 10), { passive: true });
}
function footer() {
  const s = D.settings.site, w = wa(), inPage = ['home', 'events', 'activity', 'event'].includes(page);
  $('#ftr').innerHTML = `<div class="wave" style="--c:var(--sage)"></div><footer class="ftr"><div class="wrap"><div style="height:2.5rem"></div>${inPage ? '' : waBand()}
  <div class="fg"><div><a class="logo" href="/"><img src="/images/logo.png" alt="HCDF logo"></a><h4>Follow us</h4><div class="soc">${social()}</div>${inPage ? `<a class="btn wa" href="${esc(w.channel_link)}" target="_blank" rel="noopener">${ic('whatsapp')} ${esc(w.button_text)}</a>` : ''}</div>
  <div><h4>Quick link</h4><ul><li><a href="/">Home</a></li><li><a href="/about">About</a></li><li><a href="/projects">Project</a></li><li><a href="/events">Events</a></li><li><a href="/contact">Contact us</a></li></ul><p style="margin-top:1rem"><a class="btn" href="/donate">DONATE</a></p></div>
  <div><h4>Contact</h4><div class="fc">${ic('pin')}<span>${esc(s.address)}</span></div><div class="fc">${ic('mail')}<a href="mailto:${esc(s.email)}">${esc(s.email)}</a></div><div class="fc">${ic('phone')}<span>${s.phones.split(',').map(p => `<a href="tel:${esc(p.trim())}">${esc(p.trim())}</a>`).join(', ')}</span></div></div></div>
  <div class="cp">&copy; 2025 HCDF. All right reserved by Sky Nation Agency</div></div></footer>`;
}
const actCard = (a, i = 0) => `<article class="card rv" style="--d:${(i % 4) * .08}s"><a class="cover" href="/activity?p=${a.slug}" aria-label="${esc(a.title)}"></a><div class="im"><img loading="lazy" src="${esc(a.image)}" alt="${esc(a.title)}"></div><div class="bd"><span class="meta">${fdate(a.date)}${clean(a.venue) ? ' | ' + esc(a.venue) : ''}</span><h3>${esc(a.card_title || a.title)}</h3><p>${esc((a.summary || (a.story || '').replace(/[#*]/g, '').slice(0, 150) + '...'))}</p><span class="go">${ic('arrow')}</span></div></article>`;
const evCard = (e, i = 0) => `<article class="card ev rv" style="--d:${(i % 2) * .08}s"><a class="cover" href="/event?e=${e.slug}" aria-label="${esc(e.title)}"></a>${badge(e.date)}<div class="im"><img loading="lazy" src="${esc(e.image)}" alt="${esc(e.title)}"></div><div class="bd"><span class="meta">Organized By : ${esc(e.organizer || 'HCDF')}</span><h3>${esc(e.title)}</h3><p>${esc(e.description)}</p><div class="tags">${clean(e.venue) ? `<span>${ic('pin')}${esc(e.venue)}</span>` : ''}${clean(e.time) ? `<span>${ic('clock')}${esc(e.time)}</span>` : ''}</div></div></article>`;
const waShare = t => `<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t + '\n' + location.href)}">${ic('share')} Share this update on WhatsApp</a>`;
const banner = (h, p) => `<section class="banner"><div class="wrap"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div></section><div class="wave"></div>`;
function paras(t) { return String(t || '').split(/\n+/).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join(''); }
// FormSubmit helper: posts into a hidden iframe so the visitor stays on the page
function mailForm(f, subject) {
  const email = (D.settings.donate.receipt_email || D.settings.site.email);
  f.action = 'https://formsubmit.co/' + email; f.method = 'POST'; f.target = 'fsframe';
  f.insertAdjacentHTML('beforeend', `<input type="hidden" name="_subject" value="${esc(subject)}"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_template" value="table">`);
  let fr = $('#fsframe'); if (!fr) { fr = document.createElement('iframe'); fr.name = fr.id = 'fsframe'; fr.hidden = true; document.body.append(fr); }
  const m = $('.msg', f);
  f.addEventListener('submit', () => { m.className = 'msg'; m.textContent = 'Sending...'; fr.onload = () => { m.className = 'msg ok'; m.textContent = 'Thank you. We have received your message.'; f.reset(); fr.onload = null; }; });
}
const pages = {
home() {
  const h = D.settings.home, slides = [h.hero_image, ...(h.hero_slides || [])];
  const feat = D.activities.filter(a => a.featured), cards = (feat.length ? feat : D.activities).slice(0, 4);
  const ev = D.upcoming[0], ts = D.testimonies, vol = h.volunteer_text.split(/\n+/);
  return `<section class="hero">${slides.map((s, i) => `<div class="slide ${i ? '' : 'on'}" style="background-image:url('${esc(s)}')"></div>`).join('')}
  <div class="in wrap"><h1>${esc(h.hero_title)}</h1><p>${esc(h.hero_text)}</p><div class="bt"><a class="btn or" href="/donate">DONATE</a><a class="btn wh" href="/about">KNOW MORE</a></div></div><div class="dots">${slides.map((_, i) => `<button class="${i ? '' : 'on'}" aria-label="Slide ${i + 1}"></button>`).join('')}</div></section>
  <div class="wrap pillars"><div class="pillar h rv"><h3>Health</h3><p>${esc(h.health_text)}</p></div><div class="pillar e rv" style="--d:.1s"><h3>Education</h3><p>${esc(h.education_text)}</p></div></div>
  <section class="sec"><div class="wrap split"><div class="rv"><h2>About us</h2><h3 style="margin:.4rem 0 1rem;font-weight:500">Mission Statement</h3>${paras(h.about_text)}<p style="margin-top:1.6rem"><a class="btn" href="/about">Learn More ${ic('arrow')}</a></p></div><div class="frame rv" style="--d:.15s"><img src="${esc(h.about_image)}" alt="HCDF outreach" loading="lazy"></div></div></section>
  <div class="wave" style="--c:var(--sage)"></div><section class="sec sage" style="padding-top:3rem"><div class="wrap"><p class="c rv" style="color:var(--mut)">Projects</p><h2 class="c rv">We are executors and performers</h2><div class="grid4">${cards.map(actCard).join('')}</div><p class="c" style="margin-top:2.4rem"><a class="btn ol" href="/projects">View all projects</a></p></div></section>
  <div class="wave"></div><section class="sec" style="padding-top:3rem"><div class="wrap split"><div class="rv"><h2>Work with us</h2><h3 style="margin:1rem 0;font-weight:600">${esc(vol[0])}</h3><p style="font-weight:600;color:var(--g9)">${esc(vol[1] || '')}</p><div class="frame" style="margin-top:2rem;max-width:420px"><img src="${esc(h.volunteer_image)}" alt="Volunteers at work" loading="lazy"></div></div>
  <form class="form rv" style="--d:.1s" id="volf"><h3>Become A Volunteer</h3><input name="Full Name" placeholder="Full Name*" required><input type="email" name="Email" placeholder="Email Address*" required><input type="tel" name="Phone" placeholder="Phone Number*" required><textarea name="Message" placeholder="Message*" required></textarea><button class="btn" type="submit">SUBMIT NOW</button><div class="msg" role="status"></div></form></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="support rv"><div><h2>SUPPORT US</h2><ul>${h.support_items.map(i => `<li><i>${ic('check')}</i>${esc(i)}</li>`).join('')}</ul></div><a class="btn or" href="/donate">DONATE</a></div></div></section>
  <div class="wave" style="--c:var(--sage2)"></div><section class="sec" style="background:var(--sage2);padding-top:3rem"><div class="wrap"><h2 class="c rv">Testimonial</h2><p class="sub c rv">What Our Community is Saying</p><div class="tstrip" id="ts" style="margin-top:2rem">${ts.map(t => `<div class="tcard rv"><span class="q">&ldquo;</span><p>${esc(t.testimony)}</p><div class="who">${t.photo ? `<img src="${esc(t.photo)}" alt="">` : ''}<div><b>${esc(t.name)}</b><small>Community member</small></div></div></div>`).join('') || '<p class="c">Testimonies will appear here.</p>'}</div>
  <div class="arrows"><button id="tp" aria-label="Previous">${ic('left')}</button><button id="tn" aria-label="Next">${ic('right')}</button></div>
  <form class="form rv" id="tf" style="max-width:640px;margin:3rem auto 0"><h3>Share your testimony</h3><input name="name" placeholder="Your name*" required minlength="2" maxlength="80"><textarea name="testimony" placeholder="Your testimony*" required minlength="10" maxlength="1200"></textarea><input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><button class="btn" type="submit">Submit testimony</button><div class="msg" role="status">It will appear on the site after our team approves it.</div></form></div></section>
  <section class="sec"><div class="wrap"><h2 class="rv">Events</h2><p class="rv" style="margin:.4rem 0 2rem;color:var(--mut)">Join upcoming events, outreach &amp; webinars</p>${ev ? `<div class="feat"><div class="pic rv">${badge(ev.date)}<img src="${esc(ev.image)}" alt="${esc(ev.title)}" loading="lazy"></div><div class="rv" style="--d:.1s"><h3>${esc(ev.title)}</h3><p>${esc(ev.description)}</p><div class="tags">${clean(ev.venue) ? `<span>${ic('pin')}${esc(ev.venue)}</span>` : ''}${clean(ev.time) ? `<span>${ic('clock')}${esc(ev.time)}</span>` : ''}</div><a class="btn or" href="/events">MORE EVENTS</a></div></div>` : '<p>No upcoming activities right now. Follow our WhatsApp channel for updates.</p>'}</div></section>
  <section class="sec" style="padding-top:0"><div class="wrap">${waBand()}</div></section>`;
},
about() {
  const a = D.settings.about, v = ['scale', 'search', 'heart', 'ban', 'gem', 'hand'];
  return banner('About Us', `${esc(a.quote)} - <span class="or">${esc(a.quote_author)}</span>`) + `<section class="sec" style="padding-top:3rem"><div class="wrap split"><div class="rv"><h2>Who we are</h2><div style="margin-top:1.2rem">${paras(a.who_we_are)}</div></div><div class="frame rv"><img src="${esc(D.settings.home.about_image)}" alt="HCDF outreach"></div></div>
  <div class="wrap split" style="margin-top:4rem;align-items:start"><div class="rv"><h2 style="font-size:1.8rem">Mission statement</h2><div style="margin-top:1rem">${paras(a.mission)}</div></div><div class="rv" style="--d:.1s"><h2 style="font-size:1.8rem">Vision</h2><p style="margin-top:1rem">${esc(a.vision)}</p></div></div></section>
  <div class="wave" style="--c:var(--sage)"></div><section class="sec sage" style="padding-top:3rem"><div class="wrap"><h2 class="c rv">Our Values</h2><p class="sub c rv">${esc(a.values_intro)}</p><div class="g3">${a.values.map((x, i) => `<div class="val rv" style="--d:${(i % 3) * .1}s">${ic(v[i] || 'heart')}<h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div></div></section>
  <div class="wave"></div><section class="sec" style="padding-top:3rem"><div class="wrap"><h2 class="c rv">Our Team</h2><p class="sub c rv">${esc(a.team_intro)}</p><div class="grid4" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr))">${a.team.map((m, i) => `<div class="tm rv" style="--d:${(i % 4) * .08}s"><div class="ph"><img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy"></div><h4>${esc(m.name)}</h4><span>${esc(m.role)}</span></div>`).join('')}</div></div></section>
  <div class="wave" style="--c:var(--g9)"></div><section class="sec dark" style="padding-top:3rem"><div class="wrap"><h2 class="c rv">Our Achievements</h2><div class="stats">${a.stats.map(s => `<div class="stat rv"><b data-count="${esc(s.number)}">${esc(s.number)}</b><span>${esc(s.label)}</span></div>`).join('')}</div></div></section>
  <div class="wave" style="--c:#fff"></div><section class="sec" style="padding-top:3rem">${news()}</section>`;
},
projects() {
  const cats = ['All Projects', 'Current Projects', 'Past Projects', 'Health Care', 'Humanitarian Emergencies'];
  return banner('Projects', 'Learn more about projects at HCDF') + `<section class="sec" style="padding-top:2rem"><div class="wrap"><div class="chips">${cats.map((c, i) => `<button class="chip ${i ? '' : 'on'}" data-c="${c}">${c}</button>`).join('')}</div><div class="grid3" id="pg"></div></div></section>`;
},
activity() {
  const a = D.activities.find(x => x.slug === new URLSearchParams(location.search).get('p'));
  if (!a) return banner('Project not found', '') + `<section class="sec c"><p>We could not find that project.</p><p style="margin-top:1rem"><a class="btn" href="/projects">Back to projects</a></p></section>`;
  document.title = a.title + ' | HCDF';
  return `<section class="sec" style="padding-top:3rem"><div class="wrap art"><div class="cv rv"><img src="${esc(a.image)}" alt="${esc(a.title)}"></div>${a.image_caption ? `<p class="cap">${esc(a.image_caption)}</p>` : ''}<h1 class="rv">${esc(a.title)}</h1><div class="tags"><span>${ic('clock')}${fdate(a.date)}</span>${clean(a.venue) ? `<span>${ic('pin')}${esc(a.venue)}</span>` : ''}${(a.categories || []).map(c => `<span class="pill">${esc(c)}</span>`).join('')}</div><div class="story">${md(a.story)}</div>${(a.gallery || []).length ? `<div class="gal">${a.gallery.map(g => `<figure class="rv"><img loading="lazy" src="${esc(g.image)}" alt="${esc(g.caption || a.title)}" data-lb>${g.caption ? `<figcaption class="cap">${esc(g.caption)}</figcaption>` : ''}</figure>`).join('')}</div>` : ''}<div class="row">${waShare(a.title)}<a class="btn ol" href="/projects">Back to projects</a></div></div></section><section class="sec" style="padding-top:0"><div class="wrap">${waBand()}</div></section>`;
},
events() {
  return banner('Events', 'Upcoming events and webinars hosted by HCDF or it\u2019s partners') + `<section class="sec" style="padding-top:2rem"><div class="wrap"><div class="grid3" style="grid-template-columns:repeat(auto-fill,minmax(min(440px,100%),1fr))">${D.upcoming.map(evCard).join('') || '<p class="c">No upcoming activities right now.</p>'}</div><div style="margin-top:3.5rem">${waBand()}</div></div></section>`;
},
event() {
  const e = D.upcoming.find(x => x.slug === new URLSearchParams(location.search).get('e'));
  if (!e) return banner('Event not found', '') + `<section class="sec c"><p><a class="btn" href="/events">Back to events</a></p></section>`;
  document.title = e.title + ' | HCDF';
  return `<section class="sec" style="padding-top:3rem"><div class="wrap art"><div class="cv rv" style="position:relative">${badge(e.date)}<img src="${esc(e.image)}" alt="${esc(e.title)}"></div><h1>${esc(e.title)}</h1><div class="tags"><span>${ic('clock')}${fdate(e.date)}</span>${clean(e.time) ? `<span>${ic('clock')}${esc(e.time)}</span>` : ''}${clean(e.venue) ? `<span>${ic('pin')}${esc(e.venue)}</span>` : ''}</div><p style="color:var(--mut);margin-bottom:.8rem">Organized By : ${esc(e.organizer || 'HCDF')}</p><div class="story"><p>${esc(e.description)}</p></div><div class="row">${waShare(e.title)}<a class="btn ol" href="/events">Back to events</a></div></div></section><section class="sec" style="padding-top:0"><div class="wrap">${waBand()}</div></section>`;
},
press() {
  const p = D.settings.press;
  return banner('Press Releases', '') + `<section class="sec" style="padding-top:2rem"><div class="wrap"><ul class="plist rv">${p.releases.map(r => `<li>${ic('doc')}${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(r.title)}</a>` : `<span>${esc(r.title)}</span>`}</li>`).join('')}</ul></div></section><section class="sec" style="padding-top:0">${news()}</section>`;
},
contact() {
  const s = D.settings.site;
  return banner('Contact', 'Get in touch with us') + `<section class="sec" style="padding-top:2rem"><div class="wrap"><div class="two"><div class="rv"><p style="color:var(--or);font-size:1.6rem">Contact</p><h2>Get in Touch With Us</h2><p style="margin:1rem 0;color:var(--mut)">Lorem Ipsum is simply dummy text of the printin typesetting  dummy text ever  when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
  <div class="ci"><i>${ic('mail')}</i><div><b>Message</b><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></div></div><div class="ci"><i>${ic('phone')}</i><div><b>Contact Us</b>${esc(s.phones)}</div></div><h3 style="margin:1.6rem 0 .8rem;font-size:1.3rem">Follow us on social media</h3><div class="soc">${social()}</div></div>
  <form class="form rv" id="cf" style="--d:.1s"><input name="Name" placeholder="Enter Your Name*" required><input name="Phone" type="tel" placeholder="Phone Number*" required><input name="Email" type="email" placeholder="Email Address*" required><textarea name="Message" placeholder="Your Message*" required></textarea><button class="btn" type="submit">SUBMIT</button><div class="msg" role="status"></div></form></div>
  <div class="map rv"><iframe title="HCDF on Google Maps" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent("Helen's Community Development Foundation, Lokoja")}&output=embed"></iframe></div></div></section>`;
},
donate() {
  const d = D.settings.donate;
  return banner('Donate', 'Support us by donating') + `<section class="sec" style="padding-top:2rem"><div class="wrap"><h2 class="c rv" style="font-size:clamp(2rem,4vw,3rem)">Donate Here</h2><p class="sub c rv">Your support is vital to the success of our programs and initiatives. By donating to our cause, you will be directly contributing to our mission and vision.</p>
  <div class="bank rv"><h2 class="c">Bank Details</h2><p class="sub c" style="margin-bottom:1.4rem">Every contribution, no matter how big or small, makes a difference in the lives of those we serve.</p>
  <div class="brow"><span>Bank name</span><b>${esc(d.bank_name)}</b></div><div class="brow"><span>Account name</span><b>${esc(d.account_name)}</b></div><div class="brow"><span>Account number</span><div><b id="an">${esc(d.account_number)}</b><button class="copy" data-copy="${esc(d.account_number)}">Copy</button></div></div>
  <p class="c" style="margin-top:1.6rem"><button class="btn" id="cpall">COPY ACCOUNT DETAILS</button></p><div class="note">${esc(d.donation_note)}</div>
  <div class="steps"><div>Send your gift to the account above from your bank app.</div><div>Upload your receipt below, or send it on WhatsApp.</div><div>We confirm your gift and thank you personally.</div></div></div>
  <form class="form rv" id="rf" enctype="multipart/form-data" style="max-width:760px;margin:2.4rem auto 0"><h3>Upload proof of payment</h3><label for="rn">Your name</label><input id="rn" name="Name" required><label for="ra">Amount sent</label><input id="ra" name="Amount" inputmode="decimal" required><label for="rp">Phone number</label><input id="rp" name="Phone" type="tel" required><label for="rr">Receipt (image)</label><input id="rr" name="attachment" type="file" accept="image/*" required>
  <div class="row"><button class="btn" type="submit">Send receipt</button><a class="btn wa" id="wab" target="_blank" rel="noopener" href="#">${ic('whatsapp')} I have sent it</a></div><div class="msg" role="status"></div></form></div></section>`;
}};
function news() {
  const n = D.settings.press.news || [];
  return `<div class="wrap"><h2 class="c rv">Latest News</h2><div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))">${n.map((x, i) => `<article class="card rv" style="--d:${i * .1}s"><div class="im"><img loading="lazy" src="${esc(x.image)}" alt=""></div><div class="bd"><p style="color:var(--ink);font-size:1rem">${esc(x.caption)}</p><span class="meta">${ic('clock')} ${fdate(x.date)}</span></div></article>`).join('')}</div></div>`;
}
function after() {
  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(x => io.observe(x));
  // counters
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const m = e.target.dataset.count.match(/^([\d.,]+)(.*)$/); if (!m) return;
    const end = parseFloat(m[1].replace(/,/g, '')), dec = (m[1].split('.')[1] || '').length, t0 = performance.now();
    (function tick(t) { const k = Math.min((t - t0) / 1600, 1), v = end * (1 - Math.pow(1 - k, 3)); e.target.textContent = v.toFixed(dec) + m[2]; if (k < 1) requestAnimationFrame(tick); })(t0);
  }), { threshold: .6 });
  $$('[data-count]').forEach(x => co.observe(x));
  // hero slider
  const sl = $$('.slide'), dots = $$('.dots button');
  if (sl.length > 1) { let i = 0; const go = n => { sl[i].classList.remove('on'); dots[i].classList.remove('on'); i = n % sl.length; sl[i].classList.add('on'); dots[i].classList.add('on'); }; dots.forEach((d, n) => d.onclick = () => go(n)); setInterval(() => go(i + 1), 6500); }
  // testimonies
  const ts = $('#ts'); if (ts) { const step = () => (ts.firstElementChild?.offsetWidth || 400) + 22; $('#tp').onclick = () => ts.scrollBy({ left: -step(), behavior: 'smooth' }); $('#tn').onclick = () => ts.scrollBy({ left: step(), behavior: 'smooth' }); }
  const tf = $('#tf'); if (tf) tf.onsubmit = async e => {
    e.preventDefault(); const m = $('.msg', tf); m.className = 'msg'; m.textContent = 'Sending...';
    try { const r = await fetch('/api/testimony', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(tf))) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); m.className = 'msg ok'; m.textContent = 'Thank you. Your testimony will appear after approval.'; tf.reset(); }
    catch (er) { m.className = 'msg er'; m.textContent = er.message || 'Something went wrong. Please try again.'; }
  };
  if ($('#volf')) mailForm($('#volf'), 'New volunteer request from the HCDF website');
  if ($('#cf')) mailForm($('#cf'), 'New message from the HCDF website contact form');
  // projects filter
  const pg = $('#pg'); if (pg) { const draw = c => { const l = c === 'All Projects' ? D.activities : D.activities.filter(a => (a.categories || []).includes(c)); pg.innerHTML = l.map(actCard).join('') || '<p class="c" style="grid-column:1/-1">No projects in this group yet.</p>'; $$('.rv', pg).forEach(x => io.observe(x)); }; draw('All Projects'); $$('.chip').forEach(b => b.onclick = () => { $$('.chip').forEach(x => x.classList.remove('on')); b.classList.add('on'); draw(b.dataset.c); }); }
  // lightbox
  $$('[data-lb]').forEach(im => im.onclick = () => { const d = document.createElement('div'); d.className = 'lb'; d.innerHTML = `<img src="${im.src}" alt="">`; d.onclick = () => d.remove(); document.body.append(d); });
  // donate
  const d = D.settings.donate;
  $$('.copy').forEach(b => b.onclick = () => { navigator.clipboard?.writeText(b.dataset.copy); b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1600); });
  const ca = $('#cpall'); if (ca) ca.onclick = () => { navigator.clipboard?.writeText(`${d.bank_name}\n${d.account_name}\n${d.account_number}`); ca.textContent = 'COPIED'; setTimeout(() => ca.textContent = 'COPY ACCOUNT DETAILS', 1600); };
  const rf = $('#rf'); if (rf) {
    mailForm(rf, 'Proof of payment from the HCDF website');
    const w = $('#wab'), upd = () => { const f = new FormData(rf); w.href = `https://wa.me/${d.whatsapp_number}?text=` + encodeURIComponent(`Hello HCDF, I have sent my donation.\nName: ${f.get('Name') || ''}\nAmount: ${f.get('Amount') || ''}\nPhone: ${f.get('Phone') || ''}\nI am sending my receipt here for confirmation.`); };
    rf.addEventListener('input', upd); upd();
  }
}
(async () => {
  try { D = await (await fetch('/content.json', { cache: 'no-cache' })).json(); }
  catch { $('#main').innerHTML = '<section class="sec c"><p>The site content could not be loaded. Please refresh.</p></section>'; return; }
  document.title = ({ home: 'HCDF | Helen\u2019s Community Development Foundation', about: 'About Us', projects: 'Projects', events: 'Events', press: 'Press Releases', contact: 'Contact', donate: 'Donate' }[page] || document.title) + (page === 'home' ? '' : ' | HCDF');
  D.upcoming.forEach(e => e.image = e.image || '/images/logo.png');
  header(); $('#main').innerHTML = pages[page](); footer(); after();
})();
})();
