import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import * as C from './content.mjs';
const { JANE, LIVE, PHONE, TEL, EMAIL, MAIL, IG, help, steps, services, guides, faq } = C;
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (f, s) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), s); };
const map = (a, f) => a.map(f).join('\n');
const img = (n, alt, w, h, x = '') => `<img src="../assets/img/${n}.webp" alt="${alt}" width="${w}" height="${h}" ${x || 'loading="lazy"'}>`;

const themes = {
  shoreline: { l: 'A', n: 'Shoreline', f: ['yeseva', 'figtree'] },
  breath: { l: 'B', n: 'Clear Breath', f: ['jost'] },
  hello: { l: 'C', n: 'Meet Erin', f: ['newsreader', 'figtree'] },
};
const order = Object.keys(themes);

const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'MedicalBusiness', name: 'Mindful Myofunctional Therapy LLC', url: LIVE, telephone: '+1-' + PHONE, email: EMAIL,
    address: { '@type': 'PostalAddress', addressLocality: 'Vancouver', addressRegion: 'WA', postalCode: '98660', addressCountry: 'US' },
    areaServed: ['Vancouver, WA', 'Portland, OR'], founder: { '@type': 'Person', name: 'Erin Varner' }, sameAs: [IG] },
  { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } ] });

const page = (k, { title, desc, main, services: sv }) => {
  const t = themes[k], h = sv ? 'index.html' : '';
  const nav = [['services.html', 'Services'], [h + '#help', 'What we help with'], [h + '#about', 'About Erin'], [h + '#learn', 'Learn'], [h + '#contact', 'Contact']];
  const links = map(nav, ([u, n]) => `<li><a href="${u}"${sv && n === 'Services' ? ' aria-current="page"' : ''}>${n}</a></li>`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow">
${map(t.f, f => `<link rel="preload" href="../assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`)}
<link rel="stylesheet" href="../assets/css/base.css">
<link rel="stylesheet" href="../assets/css/${k}.css">
${sv ? '' : `<script type="application/ld+json">${ld}</script>`}
</head>
<body class="${k}">
<a class="skip" href="#main">Skip to main content</a>
<aside class="concept" aria-label="Mockup navigation"><p>Mockup ${t.l}: ${t.n}</p><ul>${order.map(o => `<li><a href="../${o}/${sv ? 'services.html' : 'index.html'}"${o === k ? ' aria-current="true"' : ''}><span class="vh">Mockup </span>${themes[o].l}</a></li>`).join('')}<li><a href="../index.html">Compare all</a></li></ul></aside>
<header class="top">
  <a class="logo" href="index.html">${img('logo', 'Mindful Myofunctional Therapy, home', 640, 166, 'fetchpriority="low"')}</a>
  <nav class="wide" aria-label="Main"><ul>${links}</ul></nav>
  <a class="btn" href="${JANE}">Book online</a>
  <details class="menu"><summary>Menu</summary><nav aria-label="Main menu"><ul>${links}</ul></nav></details>
</header>
<main id="main" tabindex="-1">
${main}
</main>
<footer class="foot">
  <div class="in">
    <div><h2>Mindful Myofunctional Therapy</h2><p>Virtual sessions from Vancouver, WA 98660, for Vancouver, Portland and the surrounding area.</p><p><a class="btn" href="${JANE}">Book online</a></p></div>
    <div><h3>Contact</h3><ul><li><a href="${TEL}">${PHONE}</a></li><li><a href="${MAIL}">${EMAIL}</a></li><li><a href="${IG}">Instagram: @mindfulmyo.omt</a></li></ul></div>
    <div><h3>Explore</h3><ul><li><a href="services.html">Services</a></li><li><a href="${LIVE}/blog">Blog</a></li><li><a href="${LIVE}/free-guides">Free guides</a></li><li><a href="${LIVE}/book-recommendations">Book recommendations</a></li><li><a href="${LIVE}/referrals">Provider referrals</a></li></ul></div>
    <div><h3>Policies</h3><ul><li><a href="${LIVE}/privacy">Privacy policy</a></li><li><a href="${LIVE}/terms-and-conditions">Disclaimer</a></li><li><a href="${LIVE}/disclaimer">Terms of use</a></li></ul></div>
  </div>
  <p class="legal in">© 2026 Mindful Myofunctional Therapy LLC. The information here is educational and does not replace care from your doctor or dentist.</p>
</footer>
<nav class="dock" aria-label="Quick actions"><a class="btn" href="${JANE}">Book online</a><a class="btn alt" href="${TEL}">Call Erin</a></nav>
<script src="../assets/js/menu.js" defer></script>
</body>
</html>
`; };

const cta = (label = 'Book a free 15-minute consult') => `<p class="cta"><a class="btn big" href="${JANE}">${label}</a><a class="btn alt big" href="${TEL}">Call ${PHONE}</a></p>`;
const stepList = `<ol class="steps">${map(steps, s => `<li><h3>${s.t}</h3><p class="meta">${s.m}</p><p>${s.d}</p></li>`)}</ol>`;
const faqs = `<div class="faq">${map(faq, ([q, a]) => `<details><summary><h3>${q}</h3></summary><p>${a}</p></details>`)}</div>`;
const guideList = `<ul class="guides">${map(guides, g => `<li>${img(g.img, g.alt, g.w, g.h)}<div><h3>${g.t}</h3><p>${g.d}</p><p><a class="more" href="${LIVE + g.u}">${g.a}</a></p></div></li>`)}</ul>`;
const contact = (h = 'Talk with Erin') => `<section id="contact" class="contact" aria-labelledby="ct"><div class="in"><div><h2 id="ct">${h}</h2><p>Start with a free 15-minute consult, or send a question first. Whichever is easier for you.</p>${cta('Book a free consult')}</div>
<dl><div><dt>Phone</dt><dd><a href="${TEL}">${PHONE}</a></dd></div><div><dt>Email</dt><dd><a href="${MAIL}">${EMAIL}</a></dd></div><div><dt>Instagram</dt><dd><a href="${IG}">@mindfulmyo.omt</a></dd></div></dl></div></section>`;
const D = 'Virtual myofunctional therapy with Erin Varner for mouth breathing, snoring, TMJ pain and tongue tie. Serving Vancouver, WA and Portland, OR.';
const T = 'Myofunctional Therapy in Vancouver &amp; Portland | Mindful Myo';

/* ---------- A: Shoreline ---------- */
const A = `
<section class="hero" aria-labelledby="h">
  <picture class="bg"><source media="(max-width:700px)" srcset="../assets/img/dunes-800.webp">${img('dunes', '', 1800, 1200, 'fetchpriority="high"')}</picture>
  <div class="panel"><h1 id="h">Myofunctional therapy, from the comfort of home</h1>
  <p class="lead">Virtual sessions with Erin Varner for easier breathing, sleep and swallowing. Serving Vancouver, Portland and the wider metro area.</p>${cta()}</div>
</section>
<section class="cols" aria-labelledby="sv"><h2 id="sv" class="vh">Therapy services</h2><ul>${map(services, s => `<li><h3><a href="services.html#${s.id}">${s.t}</a></h3><p class="meta">${s.m}</p><p>${s.d}</p></li>`)}</ul></section>
<section id="about" class="about" aria-labelledby="ab"><div class="in"><div class="pic">${img('erin', 'Erin Varner, smiling, sitting on a bench outside a shop', 900, 1200)}</div><div><h2 id="ab">Meet Erin</h2>
<p class="lead">Erin Varner is a proud Pacific Northwest native, a dental hygiene graduate of Eastern Washington University, and the owner of Mindful Myo.</p>
<p>She found myofunctional therapy in 2019 while working as a hygienist, then trained with mentors in the field. She loves sharing small wins with patients and seeing how they change daily life.</p>
<p>New habits take time. Erin's aim is a supportive, enjoyable place to build them.</p><p><a class="more" href="${LIVE}/about-me">Read Erin's story</a></p></div></div></section>
<section id="help" class="help" aria-labelledby="hp"><div class="in"><h2 id="hp">What we help with</h2><p class="lead">Pick what sounds familiar to read more about it.</p>
<ul class="cards">${map(help.filter(x => x.img), x => `<li>${img(x.img, x.alt, 700, 467)}<h3>${x.t}</h3><p>${x.d}</p><p><a class="more" href="${LIVE + x.u}">${x.a}</a></p></li>`)}
<li class="plain"><h3>${help[4].t}</h3><p>${help[4].d}</p><p><a class="more" href="${LIVE + help[4].u}">${help[4].a}</a></p></li></ul></div></section>
<section class="how" aria-labelledby="hw"><div class="in"><h2 id="hw">How to get started</h2>${stepList}</div></section>
<section class="area" aria-labelledby="ar"><picture><source media="(max-width:700px)" srcset="../assets/img/bridge-700.webp">${img('bridge', 'A tower of the St. Johns Bridge in Portland, in fog', 1400, 933)}</picture><div><h2 id="ar">On both sides of the river</h2><p class="lead">Vancouver or Portland, your session is a video call away.</p><p>Skip the drive across town and practice in your own space, on a schedule that fits your day. Your therapy kit comes to you.</p>${cta('Book online')}</div></section>
<section id="learn" class="learn" aria-labelledby="ln"><div class="in"><h2 id="ln">Free guides</h2>${guideList}<h2>Common questions</h2>${faqs}</div></section>
${contact()}`;

/* ---------- B: Clear Breath ---------- */
const B = `
<section class="hero" aria-labelledby="h"><div class="in">
  <div><h1 id="h">Easier breathing starts with your tongue</h1>
  <p class="lead">Myofunctional therapy retrains the muscles of your tongue, lips and face. Meet with Erin Varner online from Vancouver, Portland or nearby.</p>${cta()}</div>
  <div class="mark"><svg viewBox="0 0 800 700" aria-hidden="true" focusable="false"><defs><clipPath id="c"><circle cx="440" cy="340" r="262"/></clipPath></defs>
  <path class="blob" d="M168 210c40-120 170-176 300-168s250 74 282 200-8 238-88 322-226 104-350 66S96 480 104 380s34-88 64-170Z"/>
  <image href="../assets/img/erin.webp" x="178" y="22" width="524" height="699" clip-path="url(#c)"/>
  <circle class="ring" cx="440" cy="340" r="290" pathLength="100" stroke-dasharray="80 20" stroke-dashoffset="-61"/><path class="wind" d="M-30 452C60 400 130 520 230 466s80-126 24-134c-42-4-48 54-10 60M-30 500C90 458 160 566 290 520s110-60 160-42c44 18 30 72-8 68-28-3-28-38-4-40M20 548c80-26 140 44 230 26"/></svg><p class="vh">Portrait of Erin Varner, smiling</p></div>
</div></section>
<section id="help" class="help" aria-labelledby="hp"><div class="in"><div class="intro"><h2 id="hp">What have you noticed?</h2><p class="lead">These can have several causes. If one sounds like you, start there.</p></div>
<ul>${map(help, x => `<li><a href="${LIVE + x.u}"><h3>${x.t}</h3><p>${x.d}</p><span class="go">Read about this<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></span></a></li>`)}</ul></div></section>
<section class="how" aria-labelledby="hw"><div class="in"><h2 id="hw">Three steps, all from home</h2>${stepList}${cta('Book step one, free')}</div></section>
<section class="plans" aria-labelledby="sv"><div class="in"><h2 id="sv">Two therapy plans</h2><p class="lead">Erin recommends one after your evaluation, so you don't have to choose now.</p><ul>${map([services[2], services[1]], s => `<li><p class="num">${s.m.split(' ')[0]}<span> sessions</span></p><h3>${s.t}</h3><p>${s.d}</p><p><a class="more" href="services.html#${s.id}">See what the ${s.m.split(' ')[0]}-session plan covers</a></p></li>`)}</ul><p>Finished a plan? <a href="services.html#additional">Additional sessions and check-ins</a> are there when you need them.</p></div></section>
<section id="about" class="about" aria-labelledby="ab"><picture><source media="(max-width:700px)" srcset="../assets/img/erin-canyon-700.webp">${img('erin-canyon', 'Erin standing on a red rock overlook above a wide canyon', 1200, 723)}</picture><div><h2 id="ab">Your therapist, Erin</h2><p class="lead">Dental hygiene graduate, Vancouver local, and keen traveler.</p><p>Erin worked as a hygienist before finding myofunctional therapy in 2019. After training with mentors in the field, she opened Mindful Myo to give people the time and support that new habits need.</p><p><a class="more" href="${LIVE}/about-me">More about Erin</a></p></div></section>
<section id="learn" class="learn" aria-labelledby="ln"><div class="in"><h2 id="ln">Learn at your own pace</h2>${guideList}</div></section>
<section class="qs" aria-labelledby="fq"><div class="in"><h2 id="fq">Good to know</h2>${faqs}</div></section>
${contact('Ready for an easier breath?')}`;

/* ---------- C: Meet Erin ---------- */
const Cc = `
<section class="hero" aria-labelledby="h"><div class="say"><h1 id="h">Hi, I'm Erin. I help people breathe, sleep and swallow with more ease.</h1>
  <p class="lead">I'm a myofunctional therapist in Vancouver, Washington. We'll meet online, so Portland is just as close.</p>${cta()}</div>
  <div class="pic">${img('erin', 'Erin Varner, smiling, sitting on a bench outside a shop', 900, 1200, 'fetchpriority="high"')}</div></section>
<section id="about" class="letter" aria-labelledby="ab"><div class="in"><h2 id="ab">Why I do this work</h2><div><p class="lead">I was a dental hygienist at a crossroads when I read an article about myofunctional therapy in 2019. I wanted to know what it could do for my patients.</p><p>I found mentors, trained with them, and saw patients change how they breathe, rest and swallow. Sharing those wins is still my favorite part of the job.</p><p>New habits take time, patience and a bit of encouragement. That's what our sessions are for.</p><p><a class="more" href="${LIVE}/about-me">Read my full story</a></p></div></div></section>
<section id="help" class="help" aria-labelledby="hp"><div class="in"><h2 id="hp">Does any of this sound familiar?</h2><ul>${map(help, x => `<li><h3>${x.t}</h3><p>${x.d}</p><p><a class="more" href="${LIVE + x.u}">${x.a}</a></p></li>`)}</ul></div></section>
<section class="how" aria-labelledby="hw"><div class="in"><h2 id="hw">What working together looks like</h2>${stepList}</div></section>
<section class="menu-list" aria-labelledby="sv"><div class="in"><h2 id="sv">Services</h2><ul>${map(services, s => `<li><h3><a href="services.html#${s.id}">${s.t}</a></h3><p>${s.d}</p><p class="meta">${s.m}</p></li>`)}</ul><p><a class="btn alt big" href="services.html">Compare the therapy plans</a></p></div></section>
<section class="area" aria-labelledby="ar"><picture><source media="(max-width:700px)" srcset="../assets/img/bridge-700.webp">${img('bridge', 'A tower of the St. Johns Bridge in Portland, in fog', 1400, 933)}</picture><div><h2 id="ar">Virtual sessions, in Vancouver and Portland</h2><p>You don't have to cross the bridge or drive across town. Meet me by video from your own home, and I'll mail your therapy kit to you.</p></div></section>
<section id="learn" class="learn" aria-labelledby="ln"><div class="in"><h2 id="ln">Free guides I made for you</h2>${guideList}</div></section>
<section class="qs" aria-labelledby="fq"><div class="in"><h2 id="fq">Questions I hear often</h2>${faqs}</div></section>
${contact("Let's talk")}`;

/* ---------- Services page, shared by all three ---------- */
const row = (n, a, b) => `<tr><th scope="row">${n}</th><td>${a}</td><td>${b}</td></tr>`, y = 'Included', no = 'Not included';
const S = `
<section class="phead" aria-labelledby="h"><div class="in"><h1 id="h">Myofunctional therapy services</h1><p class="lead">Everything happens online. Start with a free consult, then an evaluation, and Erin will recommend the plan that fits.</p>${cta()}
<nav class="jump" aria-label="On this page"><ul>${map(services, s => `<li><a href="#${s.id}">${s.t}</a></li>`)}<li><a href="#compare">Compare plans</a></li></ul></nav></div></section>
<section class="svc" aria-label="Service details"><div class="in">
<article id="evaluation"><div><h2>1:1 evaluation</h2><p class="meta">1 hour, $159</p></div><div><p class="lead">You leave knowing what is going on and what to do next.</p><ul><li>Review your health history, symptoms and main concerns</li><li>Check for tongue space and tongue restriction</li><li>Check how your facial muscles move</li><li>Learn how your symptoms relate to muscle function</li></ul><p><a class="btn" href="${JANE}">Book an evaluation</a></p></div></article>
<article id="twelve"><div><h2>Comprehensive therapy</h2><p class="meta">12 sessions</p></div><div><p class="lead">For people with more going on, including tongue tie.</p><ul><li>Tongue tie, before and after a release</li><li>TMJ pain</li><li>Sleep apnea, EDS and other complex health conditions</li><li>Orthodontic expansion, or a need for more tongue space</li><li>Thumb sucking, nail biting and lip biting</li></ul></div></article>
<article id="ten"><div><h2>10-session therapy</h2><p class="meta">10 sessions</p></div><div><p class="lead">For retraining specific patterns and habits.</p><ul><li>Tongue thrust, at rest or when swallowing</li><li>Orthodontic patients with an open bite or expansion</li><li>Mouth breathing and congestion</li><li>Poor sleep</li><li>Thumb sucking, nail biting and lip biting</li></ul></div></article>
<article id="additional"><div><h2>Additional sessions</h2><p class="meta">As needed</p></div><div><p class="lead">Extra support during or after a plan.</p><ul><li>More time on habits, muscle strength or breathing techniques</li><li>Check-ins 6 months and 1 year after therapy</li><li>Exercise review and answers to new questions</li></ul></div></article>
</div></section>
<section id="compare" class="cmp" aria-labelledby="cp"><div class="in"><h2 id="cp">Compare the plans</h2><div class="scroll" role="region" aria-label="Plan comparison table" tabindex="0"><table><thead><tr><td></td><th scope="col">10-session</th><th scope="col">Comprehensive (12)</th></tr></thead><tbody>
${row('Nasal breathing', y, y)}${row('Lip and tongue posture', y, y)}${row('Correct swallowing', y, y)}${row('Tongue tie release care', no, 'Before and after')}${row('Help finding other providers', y, 'Included, plus release providers')}${row('Therapy kit sent to your home', y, y)}</tbody></table></div></div></section>
${contact('Not sure which one?')}`;

// Design C speaks as Erin, so shared copy switches to first person there.
const me = s => [['Tell Erin','Tell me'],['with Erin by','with me by'],['online with Erin.','online with me.'],['Erin recommends one','I recommend one'],['Erin can also','I can also'],['Erin will recommend','I will recommend']].reduce((t, [a, b]) => t.replaceAll(a, b), s);
const homes = { shoreline: A, breath: B, hello: me(Cc) };
for (const k of order) {
  out(`${k}/index.html`, page(k, { title: `${T} (Mockup ${themes[k].l})`, desc: D, main: homes[k] }));
  out(`${k}/services.html`, page(k, { title: `Services | Mindful Myofunctional Therapy (Mockup ${themes[k].l})`, desc: 'Compare virtual myofunctional therapy services: evaluation, 10-session therapy, 12-session comprehensive therapy and check-ins.', main: k === 'hello' ? me(S) : S, services: true }));
}

const pick = [
  ['shoreline', 'Closest to the site you have now. Your beach photo, your four color columns and your About section, made larger and clearer.', 'Calm and familiar'],
  ['breath', 'Built around the ring and wind from your logo. Visitors start with what they have noticed, then see three steps to book.', 'Bold and quick to use'],
  ['hello', 'Your portrait and your voice come first, written as “I”. It feels like meeting you before the first call.', 'Warm and personal'],
];
out('index.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Mindful Myo website mockups</title><meta name="description" content="Three design directions for the new Mindful Myofunctional Therapy website."><meta name="robots" content="noindex, nofollow">
<link rel="stylesheet" href="assets/css/base.css"><link rel="stylesheet" href="assets/css/chooser.css"></head><body>
<a class="skip" href="#main">Skip to main content</a>
<header class="in"><img src="assets/img/logo.webp" alt="Mindful Myofunctional Therapy" width="640" height="166"></header>
<main id="main" tabindex="-1" class="in"><h1>Three directions for your new website</h1><p class="lead">Erin, open each one on your phone and on a computer. Every mockup has a home page and a services page. You can mix parts from different ones.</p>
<ul class="picks">${map(pick, ([k, d, m]) => `<li><img src="assets/img/shot-${k}.webp" alt="" width="1200" height="900"><h2><a href="${k}/index.html">${themes[k].l}: ${themes[k].n}</a></h2><p class="meta">${m}</p><p>${d}</p><p><a href="${k}/services.html">See the services page<span class="vh"> for ${themes[k].n}</span></a></p></li>`)}</ul>
<section><h2>What you asked for, and where it is</h2><dl><div><dt>Virtual sessions more prominent</dt><dd>Stated in the first screen of every design.</dd></div><div><dt>Easier scheduling</dt><dd>“Book online” is at the top of every page on a computer, and stays at the bottom of the screen on phones. It opens your Jane page.</dd></div><div><dt>Portland as well as Vancouver</dt><dd>Named near the top, and again in the page title that Google shows.</dd></div><div><dt>Social media and email</dt><dd>Phone, email and Instagram are all tappable, in the contact section and the footer.</dd></div><div><dt>Clearer, shorter services</dt><dd>One short services page with jump links and a table comparing the two plans.</dd></div><div><dt>Educational pages easier to reach</dt><dd>Each topic links straight to your matching article or guide.</dd></div></dl></section>
<section><h2>Questions for you</h2><ol><li>Which design feels most like you? Is there anything from the others you want to keep?</li><li>Is the wording right, especially design C, which speaks as you?</li><li>Are all sessions virtual, or do you also see people in person?</li><li>Would you like to show prices? Your booking page lists the evaluation at $159, so the mockups do too.</li><li>Do you have client reviews you have permission to share, and any credentials to add?</li></ol></section></main>
<footer class="in"><p>These are mockups. Booking links open your real Jane page, and article links go to your current site.</p></footer></body></html>
`);
console.log('built');
