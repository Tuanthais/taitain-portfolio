/**
 * Centralized Site, Branding, Contact & SEO Configuration.
 *
 * Update contact details, CV asset ID, or confirmed production URL here.
 * Unconfigured fields remain safely hidden in public mode.
 */

export const siteConfig = {
  /**
   * Content integrity setting:
   * Set to `false` to hide editable placeholder slots globally.
   */
  showEditablePlaceholders: false,
  /**
   * Case Study & editorial authoring mode:
   * Keep `false` for public deployment so unconfirmed placeholder blocks,
   * raw bracket labels, missing CV actions, and unverified items stay hidden.
   */
  caseStudyEditorialMode: false,
  /**
   * Set to your confirmed production URL (e.g. "https://username.github.io/repo/")
   * when ready in DEV-09. Leave empty until deployed — never invent a domain.
   */
  productionSiteUrl: '',
  themeColorLight: '#F8FAFC',
  themeColorDark: '#0B1120',
  authorName: 'Thai Thanh Tuan',
  brandWordmark: 'TAITAIN',
  defaultTitle: 'TAITAIN. — Thai Thanh Tuan | Business, Technology, Product & AI',
  defaultDescription:
    'Personal portfolio of Thai Thanh Tuan (Taitain) spanning software development, technology consulting, business analysis, product ownership, project delivery, and AI-powered automation.',
  ogImageAssetId: 'brand-og-default',
  faviconPath: 'assets/branding/favicon.svg',
  pageTitles: {
    '/': 'TAITAIN. — Thai Thanh Tuan | Business, Technology, Product & AI',
    '/about': 'About — TAITAIN. | Thai Thanh Tuan',
    '/projects': 'Projects & Case Studies — TAITAIN. | Thai Thanh Tuan',
    '/ai-automation': 'AI Innovation Lab — TAITAIN. | Thai Thanh Tuan',
    '/experience': 'Professional Experience — TAITAIN. | Thai Thanh Tuan',
  } as Record<string, string>,
};

export const contactConfig = {
  /** Set verified contact email (e.g. 'name@domain.com'). Blank hides email action in public mode. */
  email: 'thaituan260900@gmail.com',
  emailDisplay: 'thaituan260900@gmail.com',
  /** Set verified LinkedIn profile URL (https://www.linkedin.com/in/...). */
  linkedInUrl: 'https://www.linkedin.com/in/tuan-thai-thanh-22231426b/',
  linkedInDisplay: 'Thai Thanh Tuan',
  phone: '0909833497',
  phoneDisplay: '0909 833 497',
  /** Set verified GitHub profile URL (https://github.com/...). */
  githubUrl: 'https://github.com/Tuanthais',
  githubDisplay: 'Tuanthais',
  /** Optional personal website URL. */
  websiteUrl: '',
  websiteDisplay: '',
  /** References an asset ID in src/data/assets.ts (`doc-cv-pdf`). */
  cvAssetId: 'doc-cv-pdf',
  cvFileName: 'Thai-Thanh-Tuan-CV.pdf',
  /** Optional date string (e.g. 'December 2026') once CV PDF is supplied. */
  cvLastUpdated: '',
};
