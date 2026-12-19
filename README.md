# TAITAIN. — Personal Portfolio Website

A static, responsive personal portfolio website for **Thai Thanh Tuan (Taitain)** showcasing work across system integration, e-commerce digital products, enterprise systems digitalization, business analysis, product ownership, project delivery, and practical AI & intelligent automation.

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Lucide React**, and **React Router (`HashRouter`)** for seamless GitHub Pages deployment with no backend or runtime API keys required.

## Routes

| Route | Page |
| --- | --- |
| `#/` | Homepage (Hero, Brands, About, Five Pillars, Featured Case Studies, AI Lab preview, Career Journey, Stack, How I Work, Education & Certifications, Recommendations) |
| `#/about` | About Me (Personal intro, story stages, Professional DNA, domain knowledge, ecosystem, working philosophy, education, Japan programs, certifications, languages & interests) |
| `#/projects` | Projects & Case Studies (17 projects with live search and category filtering) |
| `#/projects/:slug` | Dynamic Individual Case Study template (ScrollSpy TOC, sections 01–10, interactive diagram modal, artifact gallery, related & prev/next navigation) |
| `#/experience` | Professional Experience (Career evolution, detailed org history, capability matrix, stakeholders, deliverables, international collaboration, filtered recommendations) |
| `#/ai-automation` | AI & Intelligent Automation Lab (3 capability layers, 8 application areas, 8-stage lifecycle, featured showcases, 9-step expandable orchestration, tools ecosystem, filterable playground, responsible AI principles) |

Contact is available as a shared `#contact` section across pages.

## Local Development

```bash
npm install
npm run dev
```

## Updating Content & Assets

All portfolio copy, projects, experience, education, certifications, testimonials, and AI solutions are centralized under `src/data/`:

- **`src/data/profile.ts`**: Personal info, portrait (`portraitSrc`), email (`contactEmail`), LinkedIn (`contactLinkedInUrl`), CV link (`cvUrl`), brands, stats, pillars, story, philosophy, languages, and interests.
  - Set `siteConfig.showEditablePlaceholders = false` once unverified placeholder slots (recommendations, AI playground items, optional photo/logo notes) are replaced with verified entries.
- **`src/data/projects.ts`**: All 17 projects and case study details.
- **`src/data/experience.ts`**: Career phases, 4 organizations, capability matrix, stakeholders, deliverables, and collaboration regions.
- **`src/data/skills.ts`**: ERP, E-commerce, Technical Stack, Design/Testing/Productivity tools, and 7-stage delivery lifecycle.
- **`src/data/education.ts`**: Degrees, international programs in Japan, and certifications.
- **`src/data/testimonials.ts`**: Editable recommendations (`verified: false` until replaced with real endorsements).
- **`src/data/aiSolutions.ts`**: AI layers, application areas, lifecycle steps, featured showcases, 9-step workflow, tools, and playground items.

### Adding a CV PDF, Portrait, or Logos

Place local assets in `public/` (for example `public/cv/Thai-Thanh-Tuan-CV.pdf`, `public/images/portrait.jpg`, `public/logos/company.png`) and reference them with relative paths (`./cv/...`, `./images/...`) in `src/data/profile.ts` so they work reliably under GitHub Pages subpaths.

## Production Build

```bash
npm run build
```

The static output is generated in `dist/`.

## Deploying to GitHub Pages

1. Vite is pre-configured with `base: './'` in `vite.config.ts` and the app uses `HashRouter`, so nested routes work without server rewrites.
2. Push the repository to GitHub and configure a GitHub Pages workflow (or deploy the `dist/` folder via `gh-pages`).
3. No environment variables or API keys are required.
