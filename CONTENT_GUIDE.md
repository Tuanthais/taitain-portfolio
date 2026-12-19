# TAITAIN. Content Management Guide

This guide explains how to update branding, logos, portraits, projects, case studies, artifacts, certifications, testimonials, AI content, and contact details **without editing React components**.

Run the local readiness validator anytime before publishing:

```bash
npm run validate:content
```

---

## 1. Replace the Personal Portrait
1. Save your real photograph(s) as WebP or JPG:
   - Homepage hero: `public/assets/profile/hero-portrait.webp`
   - About page (optional separate photo): `public/assets/profile/about-portrait.webp`
2. Open `src/data/assets.ts` and update `portrait-hero` / `portrait-about`:
   ```ts
   path: 'assets/profile/hero-portrait.webp',
   verificationStatus: 'ready',
   ```
3. Adjust framing if needed via `objectPosition: '50% 20%'`.

## 2. Add a Client or Employer Logo
1. Place SVG or transparent PNG files in:
   - Clients: `public/assets/logos/clients/`
   - Employers: `public/assets/logos/employers/`
2. Update the matching record in `src/data/assets.ts` (for example `logo-client-abbott` or `logo-emp-beehexa`):
   ```ts
   path: 'assets/logos/clients/abbott.svg',
   // Optional theme variants:
   // lightPath: 'assets/logos/clients/abbott-dark-text.svg',
   // darkPath: 'assets/logos/clients/abbott-light-text.svg',
   verificationStatus: 'ready',
   ```
3. Because `OrganizationLogo` reads `src/data/organizations.ts` + `src/data/assets.ts`, the logo updates across **Homepage, Projects, Case Studies, and Experience** automatically.

## 3. Add a Technology or AI Tool Logo
1. Place SVG or transparent PNG files in:
   - Systems/tech: `public/assets/logos/systems/`
   - AI tools: `public/assets/logos/ai-tools/`
2. For AI tools, update `logo-ai-*` in `src/data/assets.ts` (or `logoSrc` in `src/data/aiSolutions.ts`).
3. For technology items, set `logoSrc: 'assets/logos/systems/netsuite.svg'` in `src/data/skills.ts` and/or `systemLogos` in `src/data/projects.ts`.

> Never use external hotlinked logo APIs or unverified third-party image URLs.

## 4. Add or Update a Project / Case Study
1. Open `src/data/projects.ts`.
2. Add or edit a `Project` entry using a unique `slug`.
3. Keep `sortStartDate` set only when the project start date is confirmed (`'YYYY-MM'`).
4. **Optional real project cover image** (leave omitted when no verified real image exists):
   - When omitted, Project Cards, Homepage Featured Projects, Case Study Heroes, and AI Lab Featured Solutions automatically display the compact, brand-driven **Project Identity Header** using authentic client/employer logos and confirmed system/tool logos — no empty placeholders or AI-generated covers are rendered.
   - To enable a real cover image without editing any React component, add a local file under `public/assets/projects/` and set:
     ```ts
     coverImage: 'assets/projects/real-screenshot.webp',
     coverAlt: 'Sanitized screenshot of ...',
     coverClassification: 'sanitized-screenshot', // 'actual-screenshot' | 'sanitized-screenshot' | 'ui-prototype' | 'architecture-diagram' | 'process-diagram'
     coverApproved: true,
     coverVisibility: 'public',
     ```
   - Entries marked `coverIsIllustrative: true`, `coverApproved: false`, `coverVisibility: 'private'`, or classified as `'illustrative'` / `'concept-demo'` are **automatically hidden** from public display.
5. **Optional multi-image gallery (`visualAssets`)**:
   - The gallery section renders **only** when at least one approved real item exists; otherwise it is hidden automatically.
   ```ts
   visualAssets: [
     {
       id: 'nla-flow-1',
       title: 'Sanitized Integration Flow',
       src: 'assets/projects/nla-flow.webp',
       alt: 'Sanitized architectural flow diagram',
       classification: 'architecture-diagram', // 'actual-screenshot' | 'sanitized-screenshot' | 'ui-prototype' | 'architecture-diagram' | 'process-diagram'
       caption: 'High-level reconstructed sync sequence.',
       verified: true,
       approved: true,
       visibility: 'public',
     },
   ],
   ```
6. Put local project images in `public/assets/projects/` and use relative paths (`assets/projects/...`) so GitHub Pages subpath hosting keeps working. Never add AI-generated mockups, generic stock photos, or confidential client screenshots.

## 5. Add Project Artifacts (Public / Sanitized Only)
1. Place approved public/sanitized images or PDFs in `public/assets/artifacts/`.
2. Add an entry inside `project.artifacts` in `src/data/projects.ts`:
   ```ts
   {
     id: 'art-sanitized-spec',
     category: 'Process Modeling',
     artifactType: 'Business Process Diagram',
     title: 'Sanitized Order Sync Flow',
     description: 'Reconstructed process overview with client-sensitive details removed.',
     imageSrc: 'assets/artifacts/order-sync.webp',
     confidentiality: 'sanitized', // 'public' | 'sanitized' | 'reconstructed' | 'illustrative' | 'private'
     personalContribution: 'Led workflow analysis and exception-handling rules.',
     visibility: 'public',
   }
   ```
3. **Never** place confidential client files, credentials, internal URLs, or private records inside `public/` — static builds deploy everything in `public/` directly to the internet.

## 6. Add a Certification or Education Photo
- Certifications: edit `src/data/education.ts` (`certificationsData`). Add `badgeSrc`, `credentialId`, `credentialUrl`, `pdfUrl`, or `imageSrc` only when verified. `View Credential` and `View Certificate` buttons appear automatically when valid links exist.
- Academic / Japan photos: save under `public/assets/education/` or `public/assets/international/` and add `photoSrc` or `galleryImages` on the entry in `educationData`.

## 7. Add a Verified Testimonial
1. Open `src/data/testimonials.ts`.
2. Fill in real details only after obtaining publication permission:
   ```ts
   {
     id: 'rec-real-1',
     relationship: 'Manager',
     quote: 'Actual approved quote here.',
     fullName: 'Full Name',
     jobTitle: 'Job Title',
     company: 'Organization',
     verified: true,
     consentStatus: 'approved',
     verificationStatus: 'ready',
     visible: true,
   }
   ```
3. If `verified` is `false` or `consentStatus` is not `'approved'`, the entry stays completely hidden from public visitors.

## 8. Update Contact Info & CV PDF
1. Put your CV PDF in `public/documents/Thai-Thanh-Tuan-CV.pdf`.
2. Update `doc-cv-pdf` in `src/data/assets.ts`:
   ```ts
   path: 'documents/Thai-Thanh-Tuan-CV.pdf',
   verificationStatus: 'ready',
   ```
3. Fill in verified contact links inside `contactConfig` in `src/data/siteConfig.ts`:
   - `email`, `emailDisplay`
   - `linkedInUrl`, `linkedInDisplay`
   - `githubUrl`, `githubDisplay`
   - `websiteUrl`, `websiteDisplay`
   - `cvLastUpdated`
4. Unconfigured contact methods and the `Download CV` button stay hidden automatically in public mode.

## 9. Update AI Capabilities, Workflows & Demo Scenarios
- Verified AI capabilities, tools, 9-stage orchestration, 7-stage lifecycle, and exploration topics: `src/data/aiSolutions.ts`.
- Synthetic, deterministic Playground demo scenarios (completely separated from real project records): `src/data/aiDemos.ts`.
- To hide the **Continuous AI Exploration** section, set `aiLabConfig.showExplorationSection = false` in `src/data/aiSolutions.ts`.

## 10. Public Visibility & GitHub Pages Subpath Rules
- Keep `siteConfig.caseStudyEditorialMode = false` and `siteConfig.showEditablePlaceholders = false` in `src/data/siteConfig.ts` before publishing.
- Always store local asset paths without a hardcoded root domain (e.g. `assets/profile/hero.webp`), because `src/lib/assetResolver.ts` prepends `import.meta.env.BASE_URL` automatically.
- **Note on static HashRouter SEO:** `index.html` provides static Open Graph / Twitter metadata and `Person` JSON-LD for link crawlers. Route-specific `<title>` tags update dynamically in the browser, while social crawlers that do not execute JavaScript read `index.html` only.
- Set `siteConfig.productionSiteUrl` once your GitHub Pages or custom domain is confirmed (DEV-09).
