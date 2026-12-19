# TAITAIN. Asset Inventory & Checklist

Reflects the **actual current state** of files in this repository after **ASSET-03 & ASSET-04 (Automatic Brand & Logo Integration)**. No missing assets are marked as available, and zero external logo CDNs are hotlinked at runtime.

Run `npm run validate:content` after adding files to verify all local paths resolve cleanly.

---

## Summary Counts (Verified Locally)

- **Branding assets**: 3 ready (`favicon.svg`, light/dark wordmarks), 1 incomplete (`og-default.svg` — PNG upgrade optional)
- **Employer logos**: **4 / 4** integrated locally (6 files including light/dark variants)
- **Client logos**: **9 / 10** integrated locally (9 files; **La Vie** missing due to HTTP 403/Incapsula bot protection)
- **Academic institution logos**: **3 / 3** integrated locally (4 files including light/dark variants)
- **Enterprise, e-commerce & POS systems**: **15 / 15** integrated locally (15 files)
- **Programming, DB, API, design, delivery, testing & source control**: **15 / 15** integrated locally (16 files including light/dark GitHub)
- **AI & automation tools**: **6 / 6** integrated locally (8 files including light/dark ChatGPT and NotebookLM)
- **Total verified logo entries**: **52 unique entries / 58 local logo files** in `public/assets/logos/` (plus 4 branding SVGs = **62 total files in `public/`**)
- **Orphan files**: 0 | **Runtime external logo hotlinks**: 0

---

## Currently Available Branding Assets

| Asset | Location | Format | Related Section | Status | Classification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| T. Monogram Favicon | `public/assets/branding/favicon.svg` | SVG | Browser tab | Ready | Required |
| Light Theme Wordmark | `public/assets/branding/taitain-wordmark-light.svg` | SVG | Header & Footer (Light) | Ready | Required |
| Dark Theme Wordmark | `public/assets/branding/taitain-wordmark-dark.svg` | SVG | Header & Footer (Dark) | Ready | Required |
| Default Social Sharing Banner | `public/assets/branding/og-default.svg` | SVG (upgrade to 1200×630 PNG recommended) | Open Graph / Twitter | Incomplete | Optional enhancement |

*(**DEV-07.1 Visual Authenticity Cleanup:** All 21 artificial AI-generated `lh3.googleusercontent.com/aida/...` project cover/preview URLs — 17 in `src/data/projects.ts` and 4 in `src/data/aiSolutions.ts` — have been removed from public display and source data. Projects without verified real screenshots now automatically display compact, brand-driven **Project Identity Headers** using authentic local client, employer, system, and AI tool logos. No new AI-generated cover images or unrelated stock photos were added.)*

### Project Visual Asset Rules (Public Display)
- Real project cover images, galleries (`visualAssets`), device previews, and multi-brand previews render **only** when a real local asset exists, is classified as `actual-screenshot`, `sanitized-screenshot`, `ui-prototype`, `architecture-diagram`, or `process-diagram`, has `coverApproved: true` (or `approved: true` / `verified: true`), and is marked `visibility: 'public'`.
- Illustrative mockups, generic futuristic graphics, and empty image placeholder boxes are excluded automatically.
- Functional AI Innovation Lab visualizations (interactive workflow diagrams, ecosystem diagram, n8n-inspired workflow simulation, and 4 frontend demos) are preserved as functional diagrams rather than project cover photos.

---

## Brand & Product Logos (ASSET-03 & ASSET-04)

### Direct Employers (4 / 4)

| Organization | Category | Status | Source | Local Asset Path | Pages Used | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Un-Available Co., Ltd. | Employer | Integrated and Verified | `https://www.un-available.net/` | `public/assets/logos/employers/unavailable.png` | Home, Experience, Case Studies | `[UA]` mark; `surfaceTone: 'light'` |
| Magenest JSC | Employer | Integrated and Verified | `https://github.com/MagenestJSC` (verified `https://magenest.com/`) | `public/assets/logos/employers/magenest.jpg` | Home, Experience, Case Studies | Verified Hanoi JSC org (not unrelated GitHub user `magenest`) |
| Beehexa Corporation | Employer | Integrated and Verified | `https://www.beehexa.com/` | `public/assets/logos/employers/beehexa-light.png`, `beehexa-dark.png` | Home, Experience, Case Studies | Theme-matched light/dark lockups |
| Mobile World Group (MWG) | Employer | Integrated and Verified | `https://mwg.vn/` | `public/assets/logos/employers/mwg-light.png`, `mwg-dark.png` | Home, Experience | Theme-matched light/dark lockups |

### Client Organizations (9 / 10)

| Organization | Category | Status | Source | Local Asset Path | Pages Used | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Abbott | Client | Integrated and Verified | Wikimedia Commons (`Logo_Abbott_Laboratories.svg`) | `public/assets/logos/clients/abbott.svg` | Home, Projects, Case Studies, Experience | Added `viewBox` metadata for clean scaling; `surfaceTone: 'light'` |
| Jollibee | Client | Integrated and Verified | WorldVectorLogo (`jollibee`) | `public/assets/logos/clients/jollibee.svg` | Home, Projects, Case Studies, Experience | Official site returned HTTP 403 |
| **La Vie** | **Client** | **Missing (Manual Upload Required)** | `https://www.laviewater.com/` | *(Expected: `public/assets/logos/clients/lavie.svg`)* | Home, Projects, Case Studies, Experience | Official site blocked automated fetch (HTTP 403 / Incapsula); no verified copy on Wikimedia/SVGL/Simple Icons. Typographic fallback active. |
| MM Mega Market Vietnam | Client | Integrated but Requires Review | `https://online.mmvietnam.com/static/icons/icon-og.png` | `public/assets/logos/clients/mmvn.png` | Home, Projects, Case Studies, Experience | Uses authentic MM Click & Get e-commerce logo (`mmvietnam.com` returned 502); replace with corporate wordmark if preferred |
| Hoa Sen Group | Client | Integrated and Verified | `https://www.hoasengroup.vn/` | `public/assets/logos/clients/hoasen.png` | Home, Projects, Case Studies, Experience | Red/gold lotus crest |
| Menas | Client | Integrated and Verified | `https://menasgroup.vn/` | `public/assets/logos/clients/menas.png` | Home, Projects, Case Studies, Experience | Gold/green wordmark |
| Elmich | Client | Integrated and Verified | `https://elmich.vn/` | `public/assets/logos/clients/elmich.svg` | Home, Projects, Case Studies, Experience | Official SVG; `surfaceTone: 'light'` |
| Next Level Apparel | Client | Integrated and Verified | `https://www.nextlevelapparel.com/` | `public/assets/logos/clients/next-level-apparel.png` | Home, Projects, Case Studies, Experience | Stacked shirt + wordmark; `surfaceTone: 'light'` |
| Dapharco | Client | Integrated and Verified | `https://www.dapharco.com.vn/` | `public/assets/logos/clients/dapharco.png` | Home, Projects, Case Studies, Experience | Hexagon + wordmark; `surfaceTone: 'light'` |
| Mimone | Client | Integrated and Verified | `https://mimone.com/` | `public/assets/logos/clients/mimone.jpg` | Home, Projects, Case Studies, Experience | Official JPEG wordmark; `surfaceTone: 'light'` |

### Academic Institutions (3 / 3)

| Institution | Category | Status | Source | Local Asset Path | Pages Used | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HUTECH University | Academic | Integrated and Verified | `https://www.hutech.edu.vn/` | `public/assets/logos/education/hutech.png` | About (Education) | Official shield emblem |
| University of East Asia | Academic | Integrated and Verified | `https://www.toua-u.ac.jp/` | `public/assets/logos/education/uea-japan.svg` | About (International) | Official SVG; `surfaceTone: 'light'` |
| Kanazawa Institute of Technology | Academic | Integrated and Verified | `https://www.kanazawa-it.ac.jp/` | `public/assets/logos/education/kit-japan-light.png`, `kit-japan-dark.png` | About (International) | Theme-matched light/dark marks |

### Enterprise Systems, E-commerce & POS (15 / 15)

| Product | Status | Source | Local Asset Path | Pages Used |
| :--- | :--- | :--- | :--- | :--- |
| Oracle NetSuite | Integrated and Verified | WorldVectorLogo (`netsuite-1`) | `public/assets/logos/systems/oracle-netsuite.svg` | Home, About, Projects, Case Studies, Experience |
| Microsoft Dynamics 365 F&O | Integrated and Verified | Microsoft Learn official icons | `public/assets/logos/systems/dynamics-365-fo.svg` | Home, About, Projects, Case Studies, Experience |
| Microsoft Dynamics 365 Business Central | Integrated and Verified | Microsoft Learn official icons | `public/assets/logos/systems/dynamics-365-business-central.svg` | Home, About |
| Infor (SyteLine) | Integrated and Verified | Wikimedia Commons (`Infor_logo.svg`) | `public/assets/logos/systems/infor.svg` | Home, About, Experience |
| QuickBooks | Integrated and Verified | thesvg.org (Simple Icons) | `public/assets/logos/systems/quickbooks.svg` | Home, About |
| ITG 3S ERP | Integrated and Verified | `https://itgtechnology.vn/` | `public/assets/logos/systems/itg-3s-erp.svg` | Home, About, Projects, Case Studies, Experience (`surfaceTone: 'dark'`) |
| SQL Account | Integrated and Verified | `https://www.sql.com.my/` | `public/assets/logos/systems/sql-account.png` | Home, About, Projects, Case Studies, Experience |
| Odoo | Integrated and Verified | thesvg.org (Simple Icons) | `public/assets/logos/systems/odoo.svg` | Home, About |
| Shopify | Integrated and Verified | svgl.app | `public/assets/logos/systems/shopify.svg` | Home, About, Projects, Case Studies, Experience |
| Magento / Adobe Commerce | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/magento.svg` | Home, About, Experience |
| Shopline | Integrated and Verified | thesvg.org | `public/assets/logos/systems/shopline.svg` | Home, About, Projects, Case Studies, Experience |
| BigCommerce | Integrated and Verified | thesvg.org (Simple Icons) | `public/assets/logos/systems/bigcommerce.svg` | Home, About |
| Lazada | Integrated and Verified | Wikimedia Commons (`Lazada_(2019).svg`) | `public/assets/logos/systems/lazada.svg` | Home, About |
| Sapo | Integrated and Verified | `https://www.sapo.vn/` | `public/assets/logos/systems/sapo.svg` | Home, About, Projects, Case Studies, Experience |
| KiotViet | Integrated and Verified | `https://www.kiotviet.vn/` | `public/assets/logos/systems/kiotviet.svg` | Home, About |

### Programming, Databases, APIs, Design, Delivery, Testing & Source Control (15 / 15)

| Technology | Status | Source | Local Asset Path | Pages Used |
| :--- | :--- | :--- | :--- | :--- |
| C# | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/csharp.svg` | Home, About |
| JavaScript | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/javascript.svg` | Home, About |
| Vue.js | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/vuejs.svg` | Home, About |
| AngularJS | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/angularjs.svg` | Home, About |
| PostgreSQL | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/postgresql.svg` | Home, About |
| MySQL | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/mysql.svg` | Home, About |
| Oracle Database | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/oracle-db.svg` | Home, About |
| GraphQL | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/graphql.svg` | Home, About |
| Postman | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/postman.svg` | Home, About |
| Figma | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/figma.svg` | Home, About, Experience |
| Azure DevOps | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/azure-devops.svg` | Home, About, Experience |
| Playwright | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/playwright.svg` | Home, About |
| Docker | Integrated and Verified | Devicon (MIT) | `public/assets/logos/systems/docker.svg` | Home, About |
| GitHub | Integrated and Verified | svgl.app (light/dark) | `public/assets/logos/systems/github-light.svg`, `github-dark.svg` | AI Innovation Lab (Planned workflow node) |
| GitHub Pages | Integrated and Verified | thesvg.org (Simple Icons) | `public/assets/logos/systems/github-pages.svg` | AI Innovation Lab (Planned workflow node) |

*(Protocols & general concepts left intentionally as clean typographic chips without fabricated logos: `REST`, `SOAP`, `RESTlet`, `Middleware Integration`, `SQL`, `Browser DevTools`.)*

### AI & Automation Tools (6 / 6)

| Tool | Status | Source | Local Asset Path | Pages Used | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ChatGPT / OpenAI | Integrated and Verified | svgl.app (light/dark) | `public/assets/logos/ai-tools/chatgpt-light.svg`, `chatgpt-dark.svg` | Home, About, AI Lab, Case Studies | Theme-matched variants |
| Google NotebookLM | Integrated and Verified | `https://notebooklm.google/` | `public/assets/logos/ai-tools/notebooklm.svg`, `notebooklm-dark.svg` | Home, About, AI Lab, Case Studies | Official product favicons |
| Google Stitch | Integrated and Verified | `https://stitch.withgoogle.com/` | `public/assets/logos/ai-tools/google-stitch.png` | Home, About, AI Lab, Case Studies | Official Google Stitch icon (not Stitch Data) |
| Google AI Studio | Integrated and Verified | `https://aistudio.google.com/` | `public/assets/logos/ai-tools/google-ai-studio.png` | Home, About, AI Lab | Official product icon |
| Base44 | Integrated and Verified | `https://base44.com/` | `public/assets/logos/ai-tools/base44-icon.png` | Home, About, AI Lab, Case Studies | Official product icon |
| n8n | Integrated and Verified | svgl.app | `public/assets/logos/ai-tools/n8n.svg` | Home, About, AI Lab, Case Studies | Official brand mark |

---

## Remaining Manual Uploads (Owner-Supplied Only)

### Personal Identity & Documents
| Asset | Expected Path | Recommended Format | Related Page | Classification |
| :--- | :--- | :--- | :--- | :--- |
| Homepage Hero Portrait | `public/assets/profile/hero-portrait.webp` | WebP / JPG (4:5, ≥800px) | Homepage Hero | Required (Blocker) |
| About Page Portrait | `public/assets/profile/about-portrait.webp` | WebP / JPG (4:5, ≥800px) | About Page | Optional |
| CV PDF | `public/documents/Thai-Thanh-Tuan-CV.pdf` | PDF | Header, Contact, Hero, About | Required (Blocker) |
| Social Preview PNG | `public/assets/branding/og-default.png` | PNG (1200×630) | Social link previews | Optional |

### Missing Brand Logo
| Asset | Expected Path | Recommended Format | Related Page | Classification |
| :--- | :--- | :--- | :--- | :--- |
| La Vie Vietnam Logo | `public/assets/logos/clients/lavie.svg` | SVG / PNG | Home, Projects, Case Studies, Experience | Optional (blocked automated fetch: HTTP 403 / Incapsula) |

### Education Photos, Certifications, Evidence & Testimonials
| Asset | Expected Directory | Format | Related Pages | Classification |
| :--- | :--- | :--- | :--- | :--- |
| Academic & Japan Exchange/Internship Photos | `public/assets/education/` & `public/assets/international/` | WebP / JPG | About | Optional |
| 3 Oracle NetSuite Badges + HUTECH N3 & Award | `public/assets/certifications/` | PNG / SVG / PDF | About | Optional |
| Sanitized Screenshots / Diagrams / Public Artifacts | `public/assets/projects/` & `public/assets/artifacts/` | WebP / PNG / PDF | Case Studies | Optional |
| Approved Testimonial Portraits | `public/assets/testimonials/` | WebP / JPG | Home, Experience | Optional |

> **Confidentiality Reminder:** Never place private, internal, or client-confidential files inside `public/`.
