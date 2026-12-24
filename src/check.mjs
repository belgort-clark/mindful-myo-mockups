// Quick checks on the built site: links, headings, image descriptions. Adds what it finds to problems.txt.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), dist = path.join(root, 'site'), found = [];
const files = fs.readdirSync(dist, { recursive: true }).map(String).filter(f => f.endsWith('.html') && f !== '404.html');
const html = Object.fromEntries(files.map(f => [f.replaceAll('\\', '/'), fs.readFileSync(path.join(dist, f), 'utf8')]));
for (const [f, h] of Object.entries(html)) {
  const page = '/' + f.replace(/index\.html$/, '');
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) found.push(`${page}: should have exactly one main heading.`);
  let last = 0; for (const [, n] of h.matchAll(/<h([1-6])[\s>]/g)) { if (last && +n > last + 1) found.push(`${page}: a Heading ${n} comes right after a Heading ${last}. Use Heading ${last + 1} instead.`); last = +n; }
  if (/<img(?![^>]*\salt=)/.test(h)) found.push(`${page}: an image has no description.`);
  for (const [, u] of h.matchAll(/<a[^>]*\shref="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    const [p, id] = u.split('#'); let t = p ? path.posix.normalize(path.posix.join(path.posix.dirname(f), p)) : f;
    if (p && (p.endsWith('/') || t === '.')) t = path.posix.join(t, 'index.html');
    if (!html[t] && !fs.existsSync(path.join(dist, t))) found.push(`${page}: the link to "${u}" goes nowhere.`);
    else if (id && html[t] && !html[t].includes(`id="${id}"`)) found.push(`${page}: the link to "${u}" points to a missing section.`);
  }
}
const file = path.join(root, 'problems.txt'), all = [...(fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter(Boolean) : []), ...new Set(found.map(x => '- ' + x))];
fs.writeFileSync(file, all.join('\n'));
console.log(all.length ? all.join('\n') : `${files.length} pages checked, no problems`);
