# Mindful Myo website mockups

Three design directions for the new Mindful Myofunctional Therapy website. Open `index.html` to compare them.

| | Design | Feel |
|---|---|---|
| A | `shoreline/` | Calm, closest to the current site |
| B | `breath/` | Bold, built around the logo |
| C | `hello/` | Personal, written in Erin's voice |

Each has a home page and a services page. These are plain HTML and CSS with one tiny script, so they can be hosted anywhere.

## Editing

Words shared by all three designs are in `src/content.mjs`; page layouts are in `src/build.mjs`. Don't edit the HTML files directly, because the build replaces them. After a change, run:

    node src/build.mjs

## Accessibility

Built to WCAG 2.2 AA, with text contrast at the stricter AAA level (7:1). Tested with axe-core at 1280, 768, 390 and 320 px, plus scripted checks for keyboard focus, reflow and text spacing. Not yet tested by people using screen readers.

## The full site

Erin chose design A. The full site is in `site/`, and keeps the page addresses of the current Wix site so search results carry over.

### Editing with Pages CMS

Blog posts, client reviews, books and products are edited at https://app.pagescms.org. Every save rebuilds the site and publishes it, usually within a couple of minutes. If a save can't be published, the old version stays up and GitHub opens an issue that says what to fix.

### Editing by hand

- Posts, photos, reviews, books and products: `content/`
- Guide PDFs: `content/guides/tongue-tie-guide.pdf` and `content/guides/nasal-hygiene-guide.pdf`. Until a PDF is there, its button opens the old sign-up form.
- Page text and form addresses: `src/site-content.mjs`
- Legal pages (copied word for word): `src/data/legal/`
- Editor form: `.pages.yml`. Automatic publishing: `.github/workflows/publish.yml`

To build on a computer with Node 22, run `npm install` once, then `npm run build` and `npm run check`. The result is in `site/`, which isn't stored in GitHub.

A launch build, `node src/site.mjs --launch`, lets search engines in and adds a sitemap. It stops if any form still points at the old Wix site.

Photos, logo and text belong to Mindful Myofunctional Therapy LLC. Fonts are used under the SIL Open Font License.
