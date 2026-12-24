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

## Before launch

- Remove the `noindex` tag and the mockup bar.
- Bring over the blog, guides, forms and policies, which still link to the current site.
- Redirect old page addresses so Google results keep working.

Photos, logo and text belong to Mindful Myofunctional Therapy LLC. Fonts are used under the SIL Open Font License.
