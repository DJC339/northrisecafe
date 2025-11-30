# North Rise Cafe

Marketing site for North Rise Cafe built with Eleventy and Tailwind CSS. The site includes core pages (home, about, contact), menu, gallery, catering forms, and events for announcements.

## Features
- Eleventy 2.x with Nunjucks templates and Markdown events
- Global metadata (`src/_data/global.json`) feeding page titles, descriptions, and social tags
- Base layout with header/footer components, canonical Open Graph/Twitter meta, and hamburger nav for mobile
- Tailwind CSS 3 with typography plugin and autoprefixing
- Netlify-friendly configuration with cache and security headers
- Netlify forms with honeypot + ReCAPTCHA, plus client-side validation and inline error messaging for contact and catering

## Project Structure
```text
/
|-- .eleventy.js              # Eleventy configuration (engines, filters, shortcodes, transforms)
|-- netlify.toml              # Netlify build + headers
|-- package.json / lock       # Scripts + dependencies
|-- tailwind.config.js        # Tailwind theme + content paths
|-- postcss.config.js         # Tailwind + Autoprefixer
|-- src/
|   |-- _data/                # Global metadata + navigation
|   |-- _includes/            # Layouts, components, partials
|   |-- assets/               # CSS, JS, images (social share graphic included; hero uses src/assets/images/NorthRiseCafe.png)
|   |-- events/               # Markdown events collection
|   |-- pages/                # Static pages (home, about, contact, events listing/archive, menu, order/catering, gallery, 404, robots, sitemap)
```

## Getting Started
- Install dependencies: `npm install`
- Local dev server: `npm start` (runs Eleventy serve + Tailwind watcher)
- Production build: `npm run build` (outputs to `_site/`)

## Editing Content
- Update site title/description/social settings in `src/_data/global.json`
- Adjust navigation links in `src/_data/navigation.js`
- Edit page content in `src/pages/` and events in `src/events/`
- Replace social share artwork in `src/assets/images/social-share.svg` if you have custom imagery

## Deployment
- Netlify build command: `npm run build`
- Publish directory: `_site`
- Node version: 18 (set in `netlify.toml`)
- When forcing a redeploy (e.g., to drop stale build artifacts), push a small doc change like this README update and let Netlify rebuild from Git.

## Notes
- Services page was removed; nav updated accordingly.
- Hero image source: `src/assets/images/NorthRiseCafe.png` (PNG). Swap to WebP/AVIF for performance if available.
