# Hamza Waseem — Portfolio

A premium, responsive single-page portfolio built with **React, Vite, HTML5, CSS3, and JavaScript**. No UI framework, no animation library, and no icon package — the interface is intentionally lightweight.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
public/                 Static assets, project artwork, SEO files
src/
  components/
    layout/             Header, footer, scroll progress
    sections/           Page sections
    ui/                 Buttons, icons, headings, reveal, project card
  data/                 Editable content (site, skills, experience, projects, services, education)
  hooks/                Scroll spy and reveal-on-scroll hooks
  styles/               Design tokens, base, layout, components, sections, animations
  App.jsx
  main.jsx
index.html              Metadata, Open Graph, JSON-LD
```

## Before publishing

Search the project for `PLACEHOLDER` and replace the following:

1. **`src/data/site.js`** — email address, LinkedIn URL, GitHub URL, domain.
2. **`src/data/experience.js`** — real employers, dates, responsibilities, and achievements. The current entries are deliberately labelled placeholders.
3. **`src/data/education.js`** — real qualifications, institutions, and dates.
4. **`src/data/projects.js`** — real project details, screenshots, and live URLs. The current projects are concept previews.
5. **`index.html`** — canonical URL, Open Graph URL, social image URL, JSON-LD URLs.
6. **`public/robots.txt` and `public/sitemap.xml`** — replace the example domain.
7. **`public/og-image.png`** — replace with a 1200 × 630 image if desired.

Set `showContentNotices` to `false` in `src/data/site.js` once all placeholder content has been replaced.

## Contact form

The form is fully validated and accessible, but this is a static site. On submit it opens the visitor's email client with a pre-filled message. For a hosted form service, connect the submit handler in `src/components/sections/Contact.jsx` to Formspree, Netlify Forms, or your own endpoint.

## Accessibility and performance notes

- Semantic landmarks, one `h1`, labelled sections, skip link, visible focus styles.
- Keyboard-accessible mobile menu with Escape handling and focus return.
- `prefers-reduced-motion` support.
- Locally hosted variable fonts, custom inline SVG icons, and no runtime libraries.
- Lazy-loaded project artwork with intrinsic dimensions to reduce layout shift.

## Deployment

The `dist/` output can be deployed to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any static host. Add a SPA fallback to `index.html` if the host requires it.
