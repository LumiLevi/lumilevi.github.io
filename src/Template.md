# Astro Game Programming Portfolio

A modular, single-page game programming portfolio starter built with Astro, GSAP and Astro Content Collections. Designed for static deployment on GitHub Pages.

## 1. Requirements

- Node.js 22 or newer
- npm
- Git

## 2. Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (usually http://localhost:4321).

## 3. Configure GitHub Pages

Open `astro.config.mjs` and replace:

- `https://YOUR-USERNAME.github.io` with your GitHub Pages site URL.
- `/YOUR-REPOSITORY-NAME` with your repository name, including the leading slash.

If your repository is named `YOUR-USERNAME.github.io`, use `base: "/"`.

Commit and push the project to the `main` branch. In GitHub:

1. Open your repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push to `main` or manually run the workflow under **Actions**.

The workflow builds the Astro site and deploys the `dist` directory.

## 4. Personalize the template

Search the project for `YOUR_NAME`, `YOUR-USERNAME`, and `YOUR_EMAIL` and replace the placeholders.

Edit the following files:

- `src/sections/Hero.astro` — your headline and introduction.
- `src/sections/About.astro` — your background and interests.
- `src/sections/Skills.astro` — your actual skills and tools.
- `src/sections/Experience.astro` — work and education history.
- `src/sections/Contact.astro` — email and social links.
- `src/components/Navbar.astro` — navigation labels and links.
- `src/styles/global.css` — colours, typography, spacing and responsive styles.

## 5. Add a project (CMS-style workflow)

Create a Markdown file in `src/content/projects/`, for example `my-new-game.md`:

```md
---
title: "My New Game"
summary: "A short description of the project."
category: "Gameplay Programming"
engine: ["Unreal Engine 5"]
languages: ["C++"]
year: 2026
thumbnail: "images/my-game.webp"
featured: true
order: 4
---

## Project overview

Write about the project here.

## My contribution

- Explain what you implemented.
- Explain a technical challenge you solved.
```

Put the thumbnail in `public/images/`. Set `featured: true` to show it in the featured carousel. Set `featured: false` to show it in the additional projects grid. Lower `order` values appear first.

The collection schema is in `src/content.config.ts`. Add or change fields there when you need more project metadata.

## 6. Add or remove a page section

1. Create a new component in `src/sections/`, for example `Achievements.astro`.
2. Import it in `src/pages/index.astro`.
3. Place `<Achievements />` where it should appear.
4. Add a matching navigation anchor in `src/components/Navbar.astro` if needed.

Each section should own its markup and section-specific styling. Shared UI belongs in `src/components/`.

## 7. GSAP animations

Animation setup is in `src/scripts/animations.ts`.

Add `data-reveal` to elements you want revealed on scroll. The shared initializer animates those elements using ScrollTrigger. Keep more complex, section-specific timelines in separate files as the site grows.

The starter respects `prefers-reduced-motion`.

## 8. Carousel

`src/components/Carousel.astro` is a lightweight horizontal-scroll carousel with previous/next controls and CSS scroll snapping. It does not require a separate carousel library.

## Notes

- This is a static site. Astro Content Collections are build-time content, not a live browser-based CMS dashboard.
- Replace the placeholder project art with your own optimized screenshots.
- The template uses a Google Fonts import. For fully self-hosted fonts, download the font files and define them with `@font-face`.
- The starter is intentionally small. Add a framework or client-side island only when a feature genuinely needs it.

