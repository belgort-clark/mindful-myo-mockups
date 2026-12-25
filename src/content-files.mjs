// Reads what Erin edits in Pages CMS (the content/ folder) and prepares it for the site.
import fs from 'fs'; import path from 'path'; import { Marked } from 'marked'; import YAML from 'yaml'; import sharp from 'sharp';
const esc = s => String(s ?? '').trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function loadContent(root, dist) {
  const dir = path.join(root, 'content'), problems = [];
  const list = f => JSON.parse(fs.readFileSync(path.join(dir, 'lists', f + '.json'), 'utf8') || '[]') || [];

  // Every uploaded image gets two web sizes. Re-saving also strips hidden data such as phone location.
  const images = {};
  fs.mkdirSync(path.join(dist, 'assets/img/c'), { recursive: true });
  await Promise.all(fs.readdirSync(path.join(dir, 'images')).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).map(async f => {
    const key = f.replace(/\W+/g, '-').toLowerCase(), file = path.join(dir, 'images', f), sizes = {};
    for (const w of [700, 1200]) {
      const o = await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(dist, `assets/img/c/${key}-${w}.webp`));
      sizes[w] = { src: `@/assets/img/c/${key}-${w}.webp`, w: o.width, h: o.height };
    }
    images[f] = sizes;
  }));
  const pic = (ref, alt, size = 700, attrs = 'loading="lazy"') => {
    const i = images[decodeURIComponent(path.basename(String(ref || '')))];
    if (!i) throw new Error(`the image "${ref}" is missing`);
    return `<img src="${i[size].src}" alt="${esc(alt)}" width="${i[size].w}" height="${i[size].h}" ${attrs}>`;
  };

  const posts = [];
  for (const f of fs.readdirSync(path.join(dir, 'posts')).filter(f => f.endsWith('.md'))) {
    try {
      const m = fs.readFileSync(path.join(dir, 'posts', f), 'utf8').replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      if (!m) throw new Error('the post settings at the top of the file are damaged');
      const d = YAML.parse(m[1]);
      if (d.draft) continue;
      for (const k of ['title', 'date', 'description', 'image', 'imageAlt']) if (!String(d[k] ?? '').trim()) throw new Error(`"${k}" is empty`);
      const date = String(d.date).slice(0, 10);
      if (!/^\d{4}-\d\d-\d\d$/.test(date) || isNaN(Date.parse(date))) throw new Error(`"${d.date}" is not a date`);
      if (!m[2].trim()) throw new Error('the post has no text');
      const renderer = {
        // The title is the only top-level heading, so headings in the text start one level down.
        heading({ tokens, depth }) { const n = Math.min(6, Math.max(2, depth)); return `<h${n}>${this.parser.parseInline(tokens)}</h${n}>\n`; },
        image({ href, text }) {
          if (!text?.trim()) problems.push(`"${d.title}": a photo inside the text has no description for people who can't see it.`);
          return /^https?:/.test(href) ? `<img src="${esc(href)}" alt="${esc(text)}" loading="lazy">` : pic(href, text, 1200);
        },
        paragraph({ tokens }) { const h = this.parser.parseInline(tokens); return tokens.every(t => t.type === 'image' || !t.raw.trim()) ? h + '\n' : `<p>${h}</p>\n`; },
      };
      const html = new Marked({ renderer }).parse(m[2]);
      posts.push({ s: f.replace(/\.md$/, ''), t: esc(d.title), date, d: esc(d.description), img: d.image, alt: d.imageAlt, html, card: pic(d.image, d.imageAlt), hero: pic(d.image, d.imageAlt, 1200, 'fetchpriority="high"') });
    } catch (e) { throw new Error(`Blog post "${f}" can't be published: ${e.message}.`); }
  }
  posts.sort((a, b) => b.date.localeCompare(a.date) || a.s.localeCompare(b.s));

  const products = list('products').map(p => ({ name: esc(p.name), img: pic(p.image, '') }));
  const books = list('books').map(b => ({ title: esc(b.title), author: esc(b.author) }));
  // A review only appears once the permission box is ticked.
  const paras = t => t.trim().split(/\r?\n\s*\r?\n/).map(x => `<p>${esc(x).replace(/\r?\n/g, '<br>')}</p>`).join('');
  const reviews = list('reviews').filter(r => r.permission === true && r.quote?.trim()).map(r => {
    const same = x => x.replace(/\s+/g, ' ').trim(), short = same(r.highlight || '');
    // The highlight has to be the client's exact words.
    if (short && !same(r.quote).includes(short)) throw new Error(`The highlight for the review by "${r.name}" isn't word for word from the review.`);
    return { quote: paras(r.quote), highlight: esc(short), name: esc(r.name) };
  });
  return { posts, products, books, reviews, pic, problems };
}
