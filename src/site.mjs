// Builds the full Mindful Myo website into site/.
//   node src/site.mjs            preview build (hidden from search engines)
//   node src/site.mjs --launch   launch build (indexable, with sitemap and canonical addresses)
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import * as C from './content.mjs'; import { forms, pageCopy } from './site-content.mjs'; import { loadContent } from './content-files.mjs';
const { JANE, LIVE, PHONE, TEL, EMAIL, MAIL, IG, help, steps, services, guides, faq } = C;
const LAUNCH = process.argv.includes('--launch');
// A guide becomes a direct download once its PDF is in content/guides/, for example content/guides/tongue-tie-guide.pdf.
const pdf = k => { const f = path.join(path.dirname(fileURLToPath(import.meta.url)), '../content/guides', k + '.pdf'); return fs.existsSync(f) ? { f, mb: Math.max(0.1, fs.statSync(f).size / 1e6).toFixed(1) } : null; };
const stuck = Object.entries(forms).filter(([k]) => !pdf(k)).filter(([, u]) => u.startsWith(LIVE)).map(([k]) => k);
if (LAUNCH && stuck.length) { console.error(`Not ready to launch. These forms still point at the old Wix site, which this site replaces: ${stuck.join(', ')}. Set new addresses in src/site-content.mjs.`); process.exit(1); }
const src = path.dirname(fileURLToPath(import.meta.url)), root = path.join(src, '..'), dist = path.join(root, 'site');
fs.rmSync(dist, { recursive: true, force: true }); // site/ is always generated from scratch
const { posts, products, books, reviews, pic, problems } = await loadContent(root, dist);
const map = (a, f) => a.map(f).join('\n'), read = f => JSON.parse(fs.readFileSync(path.join(src, 'data', f), 'utf8'));
const attr = s => s.trim().replace(/&(?!amp;|quot;)/g, '&amp;').replace(/"/g, '&quot;');
const fmt = d => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Links are written as "@/page/" and become relative, so the site works in any folder or domain.
const pages = [];
const rel = (p, html) => html.replace(/"@\/([^"]*)"/g, (_, t) => { const up = '../'.repeat(p.split('/').filter(Boolean).length); return `"${(up + t) || './'}"`; });
const img = (n, alt, w, h, x = 'loading="lazy"') => `<img src="@/assets/img/${n}.webp" alt="${attr(alt)}" width="${w}" height="${h}" ${x}>`;
const nav = [['therapy-services/', 'Services'], ['myo-information/', 'How myo helps'], ['about-me/', 'About Erin'], ['blog/', 'Blog'], ['free-guides/', 'Free guides'], ['contact/', 'Contact']];
const cta = (label = 'Book a free 15-minute consult') => `<p class="cta"><a class="btn big" href="${JANE}">${label}</a><a class="btn alt big" href="${TEL}">Call ${PHONE}</a></p>`;
const contact = (h = 'Talk with Erin') => `<section class="contact" aria-labelledby="ct"><div class="in"><div><h2 id="ct">${h}</h2><p>Start with a free 15-minute consult, or send a question first. Whichever is easier for you.</p>${cta('Book a free consult')}</div>${details()}</div></section>`;
const details = () => `<dl><div><dt>Phone</dt><dd><a href="${TEL}">${PHONE}</a></dd></div><div><dt>Email</dt><dd><a href="${MAIL}">${EMAIL}</a></dd></div><div><dt>Instagram</dt><dd><a href="${IG}">@mindfulmyo.omt</a></dd></div></dl>`;
const biz = { '@type': 'MedicalBusiness', '@id': LIVE + '/#business', name: 'Mindful Myofunctional Therapy LLC', url: LIVE, telephone: '+1-' + PHONE, email: EMAIL, address: { '@type': 'PostalAddress', addressLocality: 'Vancouver', addressRegion: 'WA', postalCode: '98660', addressCountry: 'US' }, areaServed: ['Vancouver, WA', 'Portland, OR'], founder: { '@type': 'Person', name: 'Erin Varner' }, sameAs: [IG] };

function page(p, { title, desc, main, ld, date }) {
  const here = nav.find(n => p === n[0] || (n[0] === 'blog/' && p.startsWith('post/')) || (n[0] === 'free-guides/' && p.endsWith('-guide/')));
  const links = map(nav, n => `<li><a href="@/${n[0]}"${p === n[0] ? ' aria-current="page"' : here === n ? ' aria-current="true"' : ''}>${n[1]}</a></li>`);
  const url = LIVE + '/' + p.replace(/\/$/, '');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${attr(desc)}">
${LAUNCH && p !== '404' ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}
<meta property="og:title" content="${attr(title)}"><meta property="og:description" content="${attr(desc)}"><meta property="og:type" content="${date ? 'article' : 'website'}"><meta property="og:image" content="${LIVE}/assets/img/erin.webp">
<link rel="preload" href="@/assets/fonts/yeseva.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="@/assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="@/assets/site.css">
${ld ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body class="shoreline">
<a class="skip" href="#main">Skip to main content</a>
<header class="top">
  <a class="logo" href="@/">${img('logo', 'Mindful Myofunctional Therapy, home', 640, 166, '')}</a>
  <nav class="wide" aria-label="Main"><ul>${links}</ul></nav>
  <a class="btn" href="${JANE}">Book online</a>
  <details class="menu"><summary>Menu</summary><nav aria-label="Main menu"><ul>${links}</ul></nav></details>
</header>
<main id="main" tabindex="-1">
${main}
</main>
<footer class="foot">
  <div class="in">
    <div><h2>Mindful Myofunctional Therapy</h2><p>All sessions are virtual. Based in Vancouver, WA 98660, serving Vancouver, Portland and the surrounding area.</p><p><a class="btn" href="${JANE}">Book online</a></p></div>
    <div><h3>Contact</h3><ul><li><a href="${TEL}">${PHONE}</a></li><li><a href="${MAIL}">${EMAIL}</a></li><li><a href="${IG}">Instagram: @mindfulmyo.omt</a></li></ul></div>
    <div><h3>Explore</h3><ul><li><a href="@/therapy-services/">Services</a></li><li><a href="@/blog/">Blog</a></li><li><a href="@/free-guides/">Free guides</a></li><li><a href="@/book-recommendations/">Books</a></li><li><a href="@/product-recommendations/">Products</a></li><li><a href="@/referrals/">Provider referrals</a></li></ul></div>
    <div><h3>Policies</h3><ul><li><a href="@/privacy/">Privacy policy</a></li><li><a href="@/terms-and-conditions/">Disclaimer</a></li><li><a href="@/disclaimer/">Terms of use</a></li></ul></div>
  </div>
  <p class="legal in">© 2026 Mindful Myofunctional Therapy LLC. The information here is educational and does not replace care from your doctor or dentist.</p>
</footer>
<nav class="dock" aria-label="Quick actions"><a class="btn" href="${JANE}">Book online</a><a class="btn alt" href="${TEL}">Call Erin</a></nav>
<script src="@/assets/menu.js" defer></script>
</body>
</html>
`;
  const f = p === '404' ? '404.html' : p + 'index.html'; fs.mkdirSync(path.dirname(path.join(dist, f)), { recursive: true });
  // The 404 page can appear at any address, so its links start from the top of the site.
  fs.writeFileSync(path.join(dist, f), p === '404' ? html.replaceAll('"@/', LAUNCH ? '"/' : '"/mindful-myo-mockups/site/') : rel(p, html)); if (p !== '404') pages.push([url, date]);
}
const head = (h1, lead, extra = '') => `<section class="phead" aria-labelledby="h"><div class="in"><h1 id="h">${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${extra}</div></section>`;
const slug = u => u.replace(/^\/(post\/)?/, '');
const local = u => '@' + u + '/';

/* ---------- posts ---------- */
// Old addresses that Wix redirects, still used in some posts and possibly on other sites.
const moved = { 'contact-2': 'contact', 'lead-collection': 'tongue-tie-guide', 'general-1': 'free-guides' };
const fixLinks = h => h.replace(/href="https?:\/\/(?:www\.)?mindfulmyo-omt\.com\/?([^"]*)"/gi, (_, t) => { const k = t.replace(/\/$/, ''); return `href="@/${moved[k] || k}${k ? '/' : ''}"`; }).replace(/<a href="([^"]*)"><strong>([\s\S]*?)<\/strong><\/a>/g, '<a href="$1">$2</a>');
const cards = list => `<ul class="cards">${map(list, p => `<li>${p.card}<h3><a href="@/post/${p.s}/">${p.t}</a></h3><p class="date"><time datetime="${p.date}">${fmt(p.date)}</time></p><p>${p.d}</p></li>`)}</ul>`;
for (const p of posts) {
  const body = fixLinks(p.html);
  page(`post/${p.s}/`, { title: `${p.t} | Mindful Myo`, desc: p.d, date: p.date,
    ld: [{ '@type': 'BlogPosting', headline: p.t, description: p.d, datePublished: p.date, author: { '@type': 'Person', name: 'Erin Varner' }, publisher: { '@id': LIVE + '/#business' }, mainEntityOfPage: `${LIVE}/post/${p.s}` }, biz],
    main: `<article class="post"><header class="in"><p><a class="more" href="@/blog/">All articles</a></p><h1>${p.t}</h1><p class="meta">Erin Varner, <time datetime="${p.date}">${fmt(p.date)}</time></p>${p.hero}</header><div class="prose">${body}</div></article>
<section class="next" aria-labelledby="nx"><div class="in"><h2 id="nx">Keep reading</h2>${cards(posts.filter(x => x !== p).slice(0, 3))}</div></section>${contact()}` });
}
page('blog/', { title: 'Blog | Mindful Myofunctional Therapy', desc: 'Plain-language articles from Erin Varner on mouth breathing, snoring, TMJ pain, tongue tie and children’s breathing.', main: head('Blog', 'Plain-language articles on breathing, sleep, jaw pain and tongue tie.') + `<section class="list" aria-label="Articles"><div class="in">${cards(posts).replaceAll('h3>', 'h2>').replaceAll('<h3', '<h2')}</div></section>` + contact() });

/* ---------- home ---------- */
const topics = help.map(x => x.img ? x : { ...x, ref: 'post-jaw-touch.webp', alt: 'A person in a blue sweater, eyes closed, touching their jaw and neck' });
const reviewBlock = reviews.length ? `<section class="reviews" aria-labelledby="rv"><div class="in"><h2 id="rv">What clients say</h2><ul>${map(reviews, r => `<li><figure>${r.highlight ? `<blockquote class="big"><p>“${r.highlight}”</p></blockquote>` : `<blockquote>${r.quote}</blockquote>`}<figcaption>${r.name}</figcaption></figure>${r.highlight ? `<details><summary>Read the full review<span class="vh"> from ${r.name}</span></summary><blockquote>${r.quote}</blockquote></details>` : ''}</li>`)}</ul></div></section>` : '';
const guideList = (hl = 'h3') => `<ul class="guides">${map(guides, g => `<li>${img(g.img, g.alt, g.w, g.h)}<div><${hl}>${g.t}</${hl}><p>${g.d}</p><p><a class="more" href="${local(g.u)}">${g.a}</a></p></div></li>`)}</ul>`;
const stepList = `<ol class="steps">${map(steps, s => `<li><h3>${s.t}</h3><p class="meta">${s.m}</p><p>${s.d}</p></li>`)}</ol>`;
const faqs = `<div class="faq">${map(faq, ([q, a]) => `<details><summary><h3>${q}</h3></summary><p>${a}</p></details>`)}</div>`;
page('', { title: 'Myofunctional Therapy in Vancouver &amp; Portland | Mindful Myo', desc: 'Virtual myofunctional therapy with Erin Varner for mouth breathing, snoring, TMJ pain and tongue tie. Serving Vancouver, WA and Portland, OR.',
  ld: [biz, { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }], main: `
<section class="hero" aria-labelledby="h"><picture class="bg"><source media="(max-width:700px)" srcset="@/assets/img/dunes-800.webp">${img('dunes', '', 1800, 1200, 'fetchpriority="high"')}</picture>
<div class="panel"><h1 id="h">Myofunctional therapy, from the comfort of home</h1><p class="lead">Virtual sessions with Erin Varner for easier breathing, sleep and swallowing. Serving Vancouver, Portland and the wider metro area.</p>${cta()}</div></section>
<section class="cols" aria-labelledby="sv"><h2 id="sv" class="vh">Therapy services</h2><ul>${map(services, s => `<li><h3><a href="@/therapy-services/#${s.id}">${s.t}</a></h3><p class="meta">${s.m}</p><p>${s.d}</p></li>`)}</ul></section>
<section class="about" aria-labelledby="ab"><div class="in"><div class="pic">${img('erin', 'Erin Varner, smiling, sitting on a bench outside a shop', 900, 1200)}</div><div><h2 id="ab">Meet Erin</h2><p class="lead">Erin Varner is a proud Pacific Northwest native, a dental hygiene graduate of Eastern Washington University, and the owner of Mindful Myo.</p><p>She found myofunctional therapy in 2019 while working as a hygienist, then trained with mentors in the field. She loves sharing small wins with patients and seeing how they change daily life.</p><p>New habits take time. Erin's aim is a supportive, enjoyable place to build them.</p><p><a class="more" href="@/about-me/">Read Erin's story</a></p></div></div></section>
<section class="help" aria-labelledby="hp"><div class="in"><h2 id="hp">What we help with</h2><p class="lead">Pick what sounds familiar to read more about it.</p><ul class="cards">${map(topics, x => `<li>${x.ref ? pic(x.ref, x.alt) : img(x.img, x.alt, 700, 467)}<h3>${x.t}</h3><p>${x.d}</p><p><a class="more" href="${local(x.u)}">${x.a}</a></p></li>`)}</ul></div></section>
<section class="how" aria-labelledby="hw"><div class="in"><h2 id="hw">How to get started</h2>${stepList}</div></section>
${reviewBlock}
<section class="area" aria-labelledby="ar"><picture><source media="(max-width:700px)" srcset="@/assets/img/bridge-700.webp">${img('bridge', 'A tower of the St. Johns Bridge in Portland, in fog', 1400, 933)}</picture><div><h2 id="ar">On both sides of the river</h2><p class="lead">Vancouver or Portland, your session is a video call away.</p><p>Skip the drive across town and practice in your own space, on a schedule that fits your day. Your therapy kit comes to you.</p>${cta('Book online')}</div></section>
<section class="learn" aria-labelledby="ln"><div class="in"><h2 id="ln">Free guides</h2>${guideList()}<h2>Common questions</h2>${faqs}</div></section>${contact()}` });

/* ---------- services ---------- */
const row = (n, a, b) => `<tr><th scope="row">${n}</th><td>${a}</td><td>${b}</td></tr>`, y = 'Included';
page('therapy-services/', { title: 'Myofunctional Therapy Services | Mindful Myo', desc: 'Virtual myofunctional therapy: a free consult, a one-hour evaluation, 10-session therapy, 12-session comprehensive therapy and check-ins.', ld: [biz], main: head('Myofunctional therapy services', 'Every session is virtual. Start with a free consult, then an evaluation, and Erin will recommend the plan that fits.', cta() + `<nav class="jump" aria-label="On this page"><ul>${map(services, s => `<li><a href="#${s.id}">${s.t}</a></li>`)}<li><a href="#compare">Compare plans</a></li></ul></nav>`) + `
<section class="svc" aria-label="Service details"><div class="in">${map(pageCopy.services, s => `<article id="${s.id}"><div><h2>${s.t}</h2><p class="meta">${s.m}</p></div><div><p class="lead">${s.lead}</p><ul>${map(s.items, i => `<li>${i}</li>`)}</ul>${s.id === 'evaluation' ? `<p><a class="btn" href="${JANE}">Book an evaluation</a></p>` : ''}</div></article>`)}</div></section>
<section id="compare" class="cmp" aria-labelledby="cp"><div class="in"><h2 id="cp">Compare the plans</h2><div class="scroll" role="region" aria-label="Plan comparison table" tabindex="0"><table><thead><tr><td></td><th scope="col">10-session</th><th scope="col">Comprehensive (12)</th></tr></thead><tbody>${row('Nasal breathing', y, y)}${row('Lip and tongue posture', y, y)}${row('Correct swallowing', y, y)}${row('Tongue tie release care', 'Not included', 'Before and after')}${row('Help finding other providers', y, 'Included, plus release providers')}${row('Therapy kit sent to your home', y, y)}</tbody></table></div></div></section>${contact('Not sure which one?')}` });

/* ---------- about, how it helps ---------- */
page('about-me/', { title: 'About Erin Varner | Mindful Myofunctional Therapy', desc: 'Erin Varner found myofunctional therapy in 2019 while working as a dental hygienist. Read her story.', main: `<section class="story" aria-labelledby="h"><div class="in"><h1 id="h">About me</h1><div class="prose">${pageCopy.about.slice(0, 2).join('\n')}</div>${img('erin', 'Erin Varner, smiling, sitting on a bench outside a shop', 900, 1200, 'fetchpriority="high"')}</div></section>
<section class="away" aria-labelledby="aw"><picture><source media="(max-width:700px)" srcset="@/assets/img/erin-canyon-700.webp">${img('erin-canyon', 'Erin standing on a red rock overlook above a wide canyon', 1200, 723)}</picture><div><h2 id="aw">Away from work</h2>${pageCopy.about.slice(2).join('\n')}</div></section>${contact("Let's talk")}` });
page('myo-information/', { title: 'How Myofunctional Therapy Helps | Mindful Myo', desc: 'What myofunctional therapy is, the symptoms it can help with, and how awareness and strengthening exercises build lasting habits.', main: head('How myofunctional therapy helps', pageCopy.myo.lead) + `<section class="svc" aria-label="Myofunctional therapy explained"><div class="in">${map(pageCopy.myo.parts, s => `<article><div><h2>${s.t}</h2></div><div>${s.html}</div></article>`)}</div></section>
<section class="next" aria-labelledby="nx"><div class="in"><h2 id="nx">Read more on one topic</h2>${cards(posts.slice(0, 3))}<p><a class="more" href="@/blog/">See all articles</a></p></div></section>${contact()}` });

/* ---------- guides ---------- */
page('free-guides/', { title: 'Free Guides | Mindful Myofunctional Therapy', desc: 'Free guides from Erin Varner: check for a tongue tie at home, and build a nasal hygiene routine.', main: head('Free guides', 'Helpful information for your health journey, made by Erin.') + `<section class="list" aria-label="Guides"><div class="in">${guideList('h2')}<div class="also"><h2>More from Erin</h2><ul><li><a href="@/book-recommendations/">Book recommendations</a></li><li><a href="@/product-recommendations/">Product recommendations</a></li></ul></div></div></section>` + contact() });
const getGuide = k => {
  const p = pdf(k);
  if (!p) return `<p class="cta"><a class="btn big" href="${forms[k]}">Get the free guide</a></p><p>The sign-up form asks for your name and email.</p>`;
  fs.mkdirSync(path.join(dist, 'assets/guides'), { recursive: true }); fs.copyFileSync(p.f, path.join(dist, `assets/guides/${k}.pdf`));
  return `<p class="cta"><a class="btn big" href="@/assets/guides/${k}.pdf">Download the free guide (PDF, ${p.mb} MB)</a></p><p>No sign-up needed. If the PDF is hard to read with your screen reader or device, <a href="${MAIL}">email Erin</a> for another format.</p>`;
};
for (const g of guides) { const c = pageCopy.guides[slug(g.u)];
  page(slug(g.u) + '/', { title: `${c.title} | Mindful Myo`, desc: g.d, main: `<section class="gpage" aria-labelledby="h"><div class="in">${img(g.img, g.alt, g.w, g.h, 'fetchpriority="high"')}<div><h1 id="h">${c.title}</h1><p class="lead">${c.lead}</p><h2>What's inside</h2><ul class="ticks">${map(c.items, i => `<li>${i}</li>`)}</ul>${getGuide(slug(g.u))}</div></div></section>${contact()}` }); }

/* ---------- lists ---------- */
page('book-recommendations/', { title: 'Book Recommendations | Mindful Myo', desc: 'Books Erin recommends on breathing, sleep, tongue tie and jaw development.', main: head('Book recommendations', 'Good reads on breathing, sleep, tongue tie and jaw development.') + `<section class="list" aria-label="Books"><div class="in"><ul class="books">${map(books, b => `<li><h2>${b.title}</h2><p>${b.author}</p></li>`)}</ul></div></section>` + contact() });
page('product-recommendations/', { title: 'Product Recommendations | Mindful Myo', desc: 'Products and apps Erin recommends for nasal breathing, sleep, habits and tongue exercises.', main: head('Product recommendations', 'Products and apps Erin suggests. Ask her which ones suit you before you buy.') + `<section class="list" aria-label="Products"><div class="in"><ul class="prods">${map(products, p => `<li>${p.img}<h2>${p.name}</h2></li>`)}</ul></div></section>` + contact('Have a question about one?') });

/* ---------- contact, referrals ---------- */
page('contact/', { title: 'Contact Erin | Mindful Myofunctional Therapy', desc: `Book a free 15-minute consult, call ${PHONE}, or email Erin Varner.`, main: `<section class="reach" aria-labelledby="h"><div class="in"><div><h1 id="h">Get in touch</h1><p class="lead">The quickest way to start is a free 15-minute consult. Pick a time that suits you, or send a question first.</p>${cta()}${details()}<p>Please keep private health details out of email. You can share those with Erin during your visit.</p></div>${img('lighthouse', 'A white lighthouse beside evergreen trees', 1200, 800, 'fetchpriority="high"')}</div></section>` });
page('referrals/', { title: 'Provider Referrals | Mindful Myofunctional Therapy', desc: 'Refer a patient to Erin Varner for virtual myofunctional therapy in Vancouver, WA and Portland, OR.', main: head('Provider referrals', 'Dentists, orthodontists, physicians and bodyworkers: thank you for thinking of Mindful Myo for your patients.', `<p class="cta"><a class="btn big" href="${TEL}">Call Erin at ${PHONE}</a></p><p>To protect patient privacy, please share details by phone, not email.</p>`) + `<section class="svc" aria-label="Referral details"><div class="in"><article><div><h2>Reasons to refer</h2></div><div><ul class="two">${map(pageCopy.refer, r => `<li>${r}</li>`)}</ul></div></article><article><div><h2>What happens next</h2></div><div><p>Patients can start with a free 15-minute consult or book the one-hour evaluation. All sessions are virtual, so location in the Vancouver and Portland area is not a barrier.</p></div></article></div></section>` });

/* ---------- legal: text is copied word for word, only the markup is new ---------- */
for (const [f, t] of [['privacy', 'Privacy policy'], ['disclaimer', 'Terms and conditions'], ['terms-and-conditions', 'Disclaimer']]) {
  const b = read(`legal/${f}.json`); const plain = h => h.replace(/<[^>]+>/g, '').trim();
  const html = b.map(([k, h], i) => k === 'h1' ? '' : k === 'ol' ? `<h2>1. ${plain(h)}</h2>` : (k === 'p' && /^\d+\.\s+\S/.test(plain(h)) && plain(h).length < 110) ? `<h2>${plain(h).replace(/&(?!amp;|lt;|gt;)/g, '&amp;')}</h2>` : /^h[2-6]$/.test(k) ? `<h2>${fixLinks(h)}</h2>` : `<${k}>${fixLinks(h)}</${k}>`).join('\n');
  page(f + '/', { title: `${t} | Mindful Myofunctional Therapy`, desc: `${t} for Mindful Myofunctional Therapy LLC.`, main: `<section class="legaltext" aria-labelledby="h"><div class="in"><h1 id="h">${t}</h1><div class="prose">${html}</div></div></section>` });
}
page('404', { title: 'Page not found | Mindful Myo', desc: 'That page is not here.', main: head('That page is not here', 'It may have moved. These are good places to look.', `<p class="cta"><a class="btn big" href="@/">Go to the home page</a><a class="btn alt big" href="@/blog/">Read the blog</a></p>`) });

for (const [a, z] of Object.entries(moved)) { fs.mkdirSync(path.join(dist, a), { recursive: true }); fs.writeFileSync(path.join(dist, a, 'index.html'), `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Page moved</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../${z}/"></head><body><main><h1>Page moved</h1><p><a href="../${z}/">Go to the new page</a></p></main></body></html>\n`); }

/* ---------- assets ---------- */
const css = f => fs.readFileSync(path.join(root, 'assets/css', f), 'utf8');
const base = css('base.css').split('\n').filter(l => !/font-family:(Jost|Newsreader);/.test(l) && !l.includes('.concept a') && !l.startsWith('.concept') && !l.startsWith('/* mockup')).join('\n').replaceAll('../fonts/', 'fonts/').replace('.concept p{display:none}.concept{justify-content:center}', '').replace('.dock,.concept,.menu', '.dock,.menu');
for (const d of ['assets/fonts', 'assets/img']) fs.mkdirSync(path.join(dist, d), { recursive: true });
fs.writeFileSync(path.join(dist, 'assets/site.css'), base + css('shoreline.css') + fs.readFileSync(path.join(src, 'site.css'), 'utf8'));
fs.copyFileSync(path.join(root, 'assets/js/menu.js'), path.join(dist, 'assets/menu.js'));
for (const f of ['yeseva', 'figtree']) fs.copyFileSync(path.join(root, `assets/fonts/${f}.woff2`), path.join(dist, `assets/fonts/${f}.woff2`));
for (const f of ['logo', 'dunes', 'dunes-800', 'erin', 'erin-canyon', 'erin-canyon-700', 'bridge', 'bridge-700', 'breathing', 'sleep', 'jaw', 'tongue-tie', 'child', 'guide-tongue', 'guide-nasal', 'lighthouse']) fs.copyFileSync(path.join(root, `assets/img/${f}.webp`), path.join(dist, `assets/img/${f}.webp`));
if (LAUNCH) { fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${map(pages, ([u, d]) => `<url><loc>${u}</loc>${d ? `<lastmod>${d.slice(0, 10)}</lastmod>` : ''}</url>`)}\n</urlset>\n`); fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${LIVE}/sitemap.xml\n`); }
fs.writeFileSync(path.join(root, 'problems.txt'), problems.map(p => '- ' + p).join('\n'));
console.log(`${pages.length + 1} pages built (${LAUNCH ? 'launch' : 'preview'})`);
