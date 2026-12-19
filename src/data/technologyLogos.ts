/**
 * Centralized mapping from technology/system/AI tool display names & aliases
 * to Asset Registry IDs in `src/data/assets.ts`.
 *
 * Ensures every logo is stored once and reused consistently across Homepage,
 * Projects, Case Studies, About, Experience, and the AI Innovation Lab.
 */
const normalizedTechAssetMap: Record<string, string> = {
  // ERP & Accounting
  'oracle netsuite': 'logo-sys-oracle-netsuite',
  netsuite: 'logo-sys-oracle-netsuite',
  'microsoft dynamics 365 f&o': 'logo-sys-dynamics-365-fo',
  'dynamics 365 f&o': 'logo-sys-dynamics-365-fo',
  'microsoft dynamics 365 finance & operations': 'logo-sys-dynamics-365-fo',
  'dynamics 365 business central': 'logo-sys-dynamics-365-bc',
  'microsoft dynamics 365 business central': 'logo-sys-dynamics-365-bc',
  'infor syteline': 'logo-sys-infor',
  infor: 'logo-sys-infor',
  quickbooks: 'logo-sys-quickbooks',
  'itg 3s erp': 'logo-sys-itg-3s-erp',
  'itg 3s': 'logo-sys-itg-3s-erp',
  'sql account': 'logo-sys-sql-account',
  odoo: 'logo-sys-odoo',

  // E-commerce & POS
  shopify: 'logo-sys-shopify',
  magento: 'logo-sys-magento',
  'adobe commerce': 'logo-sys-magento',
  shopline: 'logo-sys-shopline',
  bigcommerce: 'logo-sys-bigcommerce',
  lazada: 'logo-sys-lazada',
  sapo: 'logo-sys-sapo',
  kiotviet: 'logo-sys-kiotviet',

  // Programming, Databases & APIs
  'c#': 'logo-tech-csharp',
  csharp: 'logo-tech-csharp',
  javascript: 'logo-tech-javascript',
  'vue.js': 'logo-tech-vuejs',
  vuejs: 'logo-tech-vuejs',
  angularjs: 'logo-tech-angularjs',
  postgresql: 'logo-tech-postgresql',
  mysql: 'logo-tech-mysql',
  'oracle database': 'logo-tech-oracle-db',
  graphql: 'logo-tech-graphql',
  postman: 'logo-tech-postman',

  // Design, Delivery, Testing & Source Control
  figma: 'logo-tech-figma',
  'figma (supporting)': 'logo-tech-figma',
  'azure devops': 'logo-tech-azure-devops',
  playwright: 'logo-tech-playwright',
  docker: 'logo-tech-docker',
  github: 'logo-tech-github',
  'github pages': 'logo-tech-github-pages',

  // AI & Automation Tools
  chatgpt: 'logo-ai-chatgpt',
  openai: 'logo-ai-chatgpt',
  'google notebooklm': 'logo-ai-notebooklm',
  notebooklm: 'logo-ai-notebooklm',
  'google stitch': 'logo-ai-stitch',
  stitch: 'logo-ai-stitch',
  'google ai studio': 'logo-ai-google-ai-studio',
  'ai studio': 'logo-ai-google-ai-studio',
  base44: 'logo-ai-base44',
  n8n: 'logo-ai-n8n',
};

/** Resolve an Asset Registry ID for any technology, platform, or AI tool name. */
export function getTechnologyAssetId(name?: string): string | undefined {
  if (!name) return undefined;
  const cleaned = name
    .replace(/^\[Logo\]\s*/i, '')
    .trim()
    .toLowerCase();
  return normalizedTechAssetMap[cleaned];
}

/** Resolve an Organization Registry ID from project client/company labels. */
export function resolveOrganizationIdFromLabel(label?: string): string | undefined {
  if (!label) return undefined;
  const clean = label.trim().toLowerCase();
  if (clean.includes('abbott')) return 'abbott';
  if (clean.includes('jollibee')) return 'jollibee';
  if (clean.includes('la vie') || clean.includes('lavie')) return 'lavie';
  if (clean.includes('mmvn') || clean.includes('mega market')) return 'mmvn';
  if (clean.includes('hoa sen')) return 'hoasen';
  if (clean.includes('menas')) return 'menas';
  if (clean.includes('elmich')) return 'elmich';
  if (clean.includes('next level')) return 'nla';
  if (clean.includes('dapharco')) return 'dapharco';
  if (clean.includes('mimone')) return 'mimone';
  if (clean.includes('un-available') || clean === 'unavailable') return 'unavailable';
  if (clean.includes('magenest')) return 'magenest';
  if (clean.includes('beehexa')) return 'beehexa';
  if (clean.includes('mwg') || clean.includes('the gioi di dong')) return 'mwg';
  if (clean.includes('hutech')) return 'hutech';
  if (clean.includes('east asia') || clean.includes('uea')) return 'uea-japan';
  if (clean.includes('kanazawa') || clean.includes('kit')) return 'kit-japan';
  return undefined;
}
