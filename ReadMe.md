# North Rise Cafe

Marketing site for North Rise Cafe built with Eleventy and Tailwind CSS. The site includes core pages (home, about, services, contact), a blog collection, and SEO-ready metadata so you can share seasonal menu updates and cafe news.

## Features
- Eleventy 2.x with Nunjucks templates and Markdown blog posts
- Global metadata (`src/_data/global.json`) feeding page titles, descriptions, and social tags
- Base layout with header/footer components and canonical Open Graph/Twitter meta
- Tailwind CSS 3 with typography plugin and autoprefixing
- Netlify-friendly configuration with cache and security headers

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
|   |-- assets/               # CSS, JS, images (social share graphic included)
|   |-- blog/                 # Markdown posts
|   |-- pages/                # Static pages (home, about, services, contact, blog listing, 404, robots, sitemap)
```

## Getting Started
- Install dependencies: `npm install`
- Local dev server: `npm start` (runs Eleventy serve + Tailwind watcher)
- Production build: `npm run build` (outputs to `_site/`)

## Editing Content
- Update site title/description/social settings in `src/_data/global.json`
- Adjust navigation links in `src/_data/navigation.js`
- Edit page content in `src/pages/` and blog posts in `src/blog/`
- Replace social share artwork in `src/assets/images/social-share.svg` if you have custom imagery

## Deployment
- Netlify build command: `npm run build`
- Publish directory: `_site`
- Node version: 18 (set in `netlify.toml`)
