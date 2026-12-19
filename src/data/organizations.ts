export type OrganizationType = 'client' | 'employer' | 'education';

export interface OrganizationRecord {
  id: string;
  displayName: string;
  shortLabel?: string;
  type: OrganizationType;
  country?: string;
  /** Populate only when official website URL is verified. */
  websiteUrl?: string;
  logoAssetId: string;
  relatedProjectSlugs: string[];
  relatedExperienceIds: string[];
  visibility: 'public' | 'private';
  note?: string;
}

/**
 * Centralized Organization Registry.
 * Strictly distinguishes direct employers from client organizations delivered through employers.
 * Updating a logo asset in `src/data/assets.ts` propagates automatically to every page.
 */
export const organizationsData: OrganizationRecord[] = [
  /* Client Organizations (10) */
  {
    id: 'abbott',
    displayName: 'Abbott',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-abbott',
    relatedProjectSlugs: ['abbott-ecommerce'],
    relatedExperienceIds: ['magenest'],
    visibility: 'public',
    note: 'Engagement delivered through Magenest.',
  },
  {
    id: 'jollibee',
    displayName: 'Jollibee',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-jollibee',
    relatedProjectSlugs: ['jollibee-ecommerce'],
    relatedExperienceIds: ['magenest'],
    visibility: 'public',
    note: 'Engagement delivered through Magenest.',
  },
  {
    id: 'lavie',
    displayName: 'La Vie',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-lavie',
    relatedProjectSlugs: ['lavie-d2c'],
    relatedExperienceIds: ['magenest'],
    visibility: 'public',
    note: 'Engagement delivered through Magenest.',
  },
  {
    id: 'mmvn',
    displayName: 'MM Mega Market Vietnam',
    shortLabel: 'MMVN',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-mmvn',
    relatedProjectSlugs: ['mmvn-ecommerce'],
    relatedExperienceIds: ['magenest'],
    visibility: 'public',
    note: 'Engagement delivered through Magenest.',
  },
  {
    id: 'hoasen',
    displayName: 'Hoa Sen',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-hoasen',
    relatedProjectSlugs: ['hoasen-ecommerce'],
    relatedExperienceIds: ['magenest'],
    visibility: 'public',
    note: 'Engagement delivered through Magenest.',
  },
  {
    id: 'menas',
    displayName: 'Menas',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-menas',
    relatedProjectSlugs: ['menas-ecommerce'],
    relatedExperienceIds: ['magenest'],
    visibility: 'public',
    note: 'Engagement delivered through Magenest.',
  },
  {
    id: 'elmich',
    displayName: 'Elmich',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-elmich',
    relatedProjectSlugs: ['elmich-sapo-netsuite'],
    relatedExperienceIds: ['beehexa'],
    visibility: 'public',
    note: 'Engagement delivered through Beehexa.',
  },
  {
    id: 'nla',
    displayName: 'Next Level Apparel',
    shortLabel: 'NLA',
    type: 'client',
    country: 'United States',
    logoAssetId: 'logo-client-nla',
    relatedProjectSlugs: ['next-level-apparel'],
    relatedExperienceIds: ['beehexa'],
    visibility: 'public',
    note: 'Remote integration engagement delivered through Beehexa.',
  },
  {
    id: 'dapharco',
    displayName: 'Dapharco',
    type: 'client',
    country: 'Vietnam',
    logoAssetId: 'logo-client-dapharco',
    relatedProjectSlugs: ['dapharco-sapo-itg3s'],
    relatedExperienceIds: ['beehexa'],
    visibility: 'public',
    note: 'Engagement delivered through Beehexa.',
  },
  {
    id: 'mimone',
    displayName: 'Mimone',
    type: 'client',
    country: 'Malaysia',
    logoAssetId: 'logo-client-mimone',
    relatedProjectSlugs: ['mimone-shopline-sqlaccount'],
    relatedExperienceIds: ['beehexa'],
    visibility: 'public',
    note: 'Remote integration engagement delivered through Beehexa.',
  },

  /* Direct Employers (4) */
  {
    id: 'unavailable',
    displayName: 'Un-Available',
    shortLabel: 'UA',
    type: 'employer',
    country: 'Vietnam',
    logoAssetId: 'logo-emp-unavailable',
    relatedProjectSlugs: [
      'enterprise-rfid-tracking',
      'enterprise-efficiency-qc',
      'enterprise-packing-wms-rfid',
      'enterprise-mobile-hrm',
    ],
    relatedExperienceIds: ['unavailable'],
    visibility: 'public',
  },
  {
    id: 'magenest',
    displayName: 'Magenest',
    shortLabel: 'MG',
    type: 'employer',
    country: 'Vietnam',
    logoAssetId: 'logo-emp-magenest',
    relatedProjectSlugs: [
      'abbott-ecommerce',
      'jollibee-ecommerce',
      'lavie-d2c',
      'mmvn-ecommerce',
      'hoasen-ecommerce',
      'menas-ecommerce',
    ],
    relatedExperienceIds: ['magenest'],
    visibility: 'public',
  },
  {
    id: 'beehexa',
    displayName: 'Beehexa',
    shortLabel: 'BX',
    type: 'employer',
    country: 'Vietnam',
    logoAssetId: 'logo-emp-beehexa',
    relatedProjectSlugs: [
      'elmich-sapo-netsuite',
      'next-level-apparel',
      'dapharco-sapo-itg3s',
      'mimone-shopline-sqlaccount',
    ],
    relatedExperienceIds: ['beehexa'],
    visibility: 'public',
  },
  {
    id: 'mwg',
    displayName: 'Mobile World Group (MWG)',
    shortLabel: 'MWG',
    type: 'employer',
    country: 'Vietnam',
    logoAssetId: 'logo-emp-mwg',
    relatedProjectSlugs: [],
    relatedExperienceIds: ['mwg'],
    visibility: 'public',
  },

  /* Academic Institutions (3) */
  {
    id: 'hutech',
    displayName: 'HUTECH University',
    shortLabel: 'HUTECH',
    type: 'education',
    country: 'Vietnam',
    logoAssetId: 'logo-edu-hutech',
    relatedProjectSlugs: [],
    relatedExperienceIds: [],
    visibility: 'public',
  },
  {
    id: 'uea-japan',
    displayName: 'University of East Asia',
    shortLabel: 'UEA',
    type: 'education',
    country: 'Japan',
    logoAssetId: 'logo-edu-uea',
    relatedProjectSlugs: [],
    relatedExperienceIds: [],
    visibility: 'public',
  },
  {
    id: 'kit-japan',
    displayName: 'Kanazawa Institute of Technology',
    shortLabel: 'KIT',
    type: 'education',
    country: 'Japan',
    logoAssetId: 'logo-edu-kit',
    relatedProjectSlugs: [],
    relatedExperienceIds: [],
    visibility: 'public',
  },
];

export const getOrganizationById = (id?: string): OrganizationRecord | undefined =>
  id ? organizationsData.find((o) => o.id === id) : undefined;

export const getOrganizationByName = (name?: string): OrganizationRecord | undefined => {
  if (!name) return undefined;
  const clean = name.trim().toLowerCase();
  return organizationsData.find(
    (o) =>
      o.displayName.toLowerCase() === clean ||
      (o.shortLabel && o.shortLabel.toLowerCase() === clean)
  );
};

export const getClientOrganizations = (): OrganizationRecord[] =>
  organizationsData.filter((o) => o.type === 'client' && o.visibility === 'public');

export const getEmployerOrganizations = (): OrganizationRecord[] =>
  organizationsData.filter((o) => o.type === 'employer' && o.visibility === 'public');
