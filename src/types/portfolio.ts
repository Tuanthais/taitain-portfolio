export type ProjectCategory = 'integration' | 'ecommerce' | 'enterprise' | 'ai';

export interface LogoAsset {
  id: string;
  name: string;
  shortLabel?: string;
  /** Optional local or hosted image URL. Leave empty to render the replaceable slot. */
  src?: string;
  alt?: string;
  context?: string;
}

export interface ProfileStat {
  id: string;
  value: string;
  description: string;
  icon: 'corporate_fare' | 'workspaces' | 'workspace_premium' | 'school';
}

export interface CapabilityPillar {
  id: string;
  label: string;
  title: string;
  description?: string;
  icon: 'terminal' | 'account_tree' | 'layers' | 'rocket_launch' | 'auto_awesome';
  skills: string[];
  deliverables?: string[];
  relatedProjectSlugs?: string[];
  highlighted?: boolean;
  colSpanDesktop: 2 | 3;
}

export interface StoryStage {
  stage: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface ProfessionalDnaItem {
  id: string;
  title: string;
  description: string;
  icon: 'terminal' | 'business_center' | 'layers' | 'rocket_launch' | 'auto_awesome';
  highlighted?: boolean;
}

export interface DomainKnowledgeItem {
  id: string;
  title: string;
  description: string;
  processes?: string[];
  systems?: string[];
  involvementNote?: string;
  relatedProjectSlugs?: string[];
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  note: string;
  isPlaceholderNote?: boolean;
}

export interface InterestItem {
  id: string;
  title: string;
  note: string;
  imageSrc?: string;
}

export interface PersonalProfile {
  brandName: string;
  fullName: string;
  shortName: string;
  tagline: string;
  footerTagline: string;
  location: string;
  educationSummary: string;
  heroDisciplineLine: string;
  heroHeadline: string;
  heroDescription: string;
  portraitSrc?: string;
  portraitAlt: string;
  portraitBadge: string;
  aboutHeadline: string;
  aboutSummary: string;
  aboutPageEyebrow: string;
  aboutPageHeadline: string;
  aboutPageSubheadline: string;
  aboutPageDescription: string;
  contactEmail: string;
  contactEmailDisplay: string;
  contactLinkedInUrl: string;
  contactLinkedInDisplay: string;
  /** Set to a public PDF path (e.g. "./cv/Thai-Thanh-Tuan-CV.pdf") when available. */
  cvUrl?: string;
  cvFileName: string;
  brands: LogoAsset[];
  stats: ProfileStat[];
  pillars: CapabilityPillar[];
  storyStages: StoryStage[];
  professionalDna: ProfessionalDnaItem[];
  domainKnowledge: DomainKnowledgeItem[];
  philosophy: PhilosophyPrinciple[];
  languages: LanguageItem[];
  interests: InterestItem[];
}

export type SkillExperienceType =
  | 'System Research'
  | 'API Research'
  | 'Technical Consulting'
  | 'Development'
  | 'System Integration'
  | 'Business Analysis'
  | 'Practical Tool Usage'
  | 'Workflow Automation';

export interface SkillItem {
  name: string;
  context: string;
  hasLogoSlot?: boolean;
  logoSrc?: string;
  experienceTypes?: SkillExperienceType[];
  relatedProjectSlugs?: string[];
  capabilities?: string[];
  accent?: boolean;
  mono?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
  showOnHome?: boolean;
}

export interface LifecycleStage {
  stage: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface ProjectChallenge {
  title: string;
  problemDescription: string;
  impactAndConstraints: string;
}

export interface ProjectResponsibility {
  title: string;
  description: string;
}

export type ProjectSectionKey =
  | 'overview'
  | 'challenges'
  | 'role'
  | 'discovery'
  | 'solution-design'
  | 'features'
  | 'delivery'
  | 'artifacts'
  | 'outcomes'
  | 'learnings';

export type ProjectSolutionStatus = 'applied' | 'prototype' | 'conceptual';

export interface ProjectSystemRef {
  name: string;
  logoSrc?: string;
  context?: string;
}

export interface ProjectBrandAsset {
  brand: string;
  label: string;
  imageSrc?: string;
  imageAlt?: string;
  logoSrc?: string;
}

export interface ProjectDevicePreview {
  device: 'desktop' | 'mobile';
  label: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface ProjectQuantitativeOutcome {
  label: string;
  value: string;
  context?: string;
  verified: boolean;
}

export interface ProjectAiArchitecture {
  input: string;
  processing: string;
  output: string;
  humanGate: string;
  limitations: string[];
  improvements: string[];
}

export type VisualClassification =
  | 'actual-screenshot'
  | 'sanitized-screenshot'
  | 'ui-prototype'
  | 'architecture-diagram'
  | 'process-diagram'
  | 'illustrative'
  | 'concept-demo';

export type ConfidentialityClassification =
  | 'public'
  | 'sanitized'
  | 'reconstructed'
  | 'illustrative'
  | 'private';

export interface ProjectVisualAsset {
  id: string;
  assetId?: string;
  title: string;
  description?: string;
  src?: string;
  alt: string;
  classification: VisualClassification;
  caption?: string;
  relatedSection?: ProjectSectionKey;
  source?: string;
  verified?: boolean;
  approved?: boolean;
  visibility?: 'public' | 'private';
}

export interface ProjectArtifact {
  id: string;
  projectId?: string;
  category: string;
  artifactType?: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  thumbnailSrc?: string;
  assetUrl?: string;
  downloadUrl?: string;
  externalUrl?: string;
  personalContribution?: string;
  previewType?: 'image' | 'diagram' | 'pdf' | 'external' | 'none';
  confidentialityNote?: string;
  confidentiality?: ConfidentialityClassification;
  verificationStatus?: 'ready' | 'incomplete' | 'missing' | 'unverified' | 'private';
  statusLabel?: string;
  visibility?: 'public' | 'editorial' | 'private';
}

export interface ProjectDiagram {
  label: string;
  disclaimer: string;
  caption: string;
  type: 'integration' | 'workflow' | 'architecture' | 'comparison' | 'journey';
  nodes: {
    logoSlot?: string;
    logoSrc?: string;
    title: string;
    subtitle: string;
  }[];
  bridgeLabel?: string;
  bridgeSublabel?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle?: string;
  subtitle?: string;
  client: string;
  clientLogoLabel?: string;
  clientLogoSrc?: string;
  country?: string;
  company?: string;
  companyLogoLabel?: string;
  category: ProjectCategory;
  categoryLabel: string;
  badgeLabel?: string;
  role: string;
  roleShort?: string;
  period: string;
  /** ISO YYYY-MM only when project start date is confirmed. Never invent missing dates. */
  sortStartDate?: string;
  /** Lower number appears earlier when sorting by Featured Priority. */
  featuredPriority?: number;
  summary: string;
  /** Optional real, publicly approved cover visual. Leave omitted/empty to use compact logo-based identity header. */
  coverImage?: string;
  coverAlt?: string;
  coverTag?: string;
  coverClassification?: VisualClassification;
  coverApproved?: boolean;
  coverVisibility?: 'public' | 'private';
  coverIsIllustrative?: boolean;
  featuredOnHome?: boolean;
  defaultHomeVisible?: boolean;
  solutionStatus?: ProjectSolutionStatus;
  solutionStatusNote?: string;
  capabilities?: string[];
  connectedSystems?: string[];
  connectedSystemShort?: string[];
  systemLogos?: ProjectSystemRef[];
  erpModules?: string[];
  multiBrandAssets?: ProjectBrandAsset[];
  devicePreviews?: ProjectDevicePreview[];
  visualAssets?: ProjectVisualAsset[];
  searchKeywords: string;
  scope: string;
  existingSystems: string;
  contextAndObjectives: string;
  stakeholders: string;
  challenges: ProjectChallenge[];
  responsibilities: ProjectResponsibility[];
  personalDecisions?: string[];
  collaborationNotes?: string;
  personalVsTeamScope: string;
  discoveryPoints: string[];
  diagram?: ProjectDiagram;
  aiArchitecture?: ProjectAiArchitecture;
  workflowComparison?: { asIs: string[]; toBe: string[] };
  features: { title: string; description: string }[];
  deliveryNote?: string;
  showDeliverySection?: boolean;
  aiEnablementNote?: string;
  showAiEnablementSection?: boolean;
  artifacts: ProjectArtifact[];
  outcomes: {
    business: string;
    technical: string;
    metrics: string;
  };
  outcomesQualitative?: {
    business?: string;
    technical?: string;
  };
  outcomesQuantitative?: ProjectQuantitativeOutcome[];
  learnings: {
    technical: string;
    consulting: string;
  };
  hiddenSections?: ProjectSectionKey[];
  sectionOverrides?: Partial<
    Record<ProjectSectionKey, { eyebrow?: string; title?: string; tocLabel?: string }>
  >;
  relatedSlugs: string[];
}

export interface ExperienceItem {
  id: string;
  companyKey: string;
  companyName: string;
  companyShort: string;
  companyLogoSrc?: string;
  officialRole: string;
  period: string;
  focusDomain: string;
  focusSummary: string;
  homeSummary: string;
  isCurrent?: boolean;
  stageLabel?: string;
  functionalHighlights?: string[];
  responsibilities: string[];
  personalContributions?: string[];
  deliverables?: string[];
  relatedProjects: {
    title: string;
    subtitle: string;
    roleLabel?: string;
    slug?: string;
    logoSlot?: string;
  }[];
  relatedProjectsHeading: string;
  relatedProjectsDescription?: string;
  relatedProjectLayout: 'chips' | 'grid' | 'list' | 'none';
  systemsAndSkills: string[];
  optionalNote?: string;
  artifactsStatus?: string;
}

export interface CareerEvolutionPhase {
  period: string;
  title: string;
  description: string;
  icon: 'terminal' | 'sync_alt' | 'schema' | 'auto_awesome';
  targetExperienceId?: string;
  highlighted?: boolean;
}

export interface CapabilityMatrixRow {
  capability: string;
  mwg: boolean;
  beehexa: boolean;
  magenest: boolean;
  unavailable: boolean;
  notes?: {
    mwg?: string;
    beehexa?: string;
    magenest?: string;
    unavailable?: string;
  };
}

export interface StakeholderGroup {
  id: string;
  title: string;
  description: string;
  collaborationType?: string;
  icon:
    | 'account_balance'
    | 'groups'
    | 'person_check'
    | 'event_note'
    | 'code'
    | 'fact_check'
    | 'handshake'
    | 'cable';
}

export interface DeliverableItem {
  title: string;
  description?: string;
  icon: string;
  caseStudySlug?: string;
}

export interface CollaborationRegion {
  id: string;
  country: string;
  badge: string;
  flagType: 'vn' | 'us' | 'my';
  description: string;
  highlights: string[];
  relatedClients?: string[];
  actionLabel?: string;
  actionSlug?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  country?: string;
  logoSlot: string;
  logoSrc?: string;
  period: string;
  statusOrGpa: string;
  summary: string;
  photoSlotLabel?: string;
  photoSrc?: string;
  credentialUrl?: string;
  galleryImages?: { src: string; alt: string; caption?: string }[];
  type: 'degree' | 'international';
  programMode?: string;
}

export interface CertificationItem {
  id: string;
  badgeLabel: string;
  badgeSrc?: string;
  badgeAssetId?: string;
  title: string;
  issuer: string;
  date: string;
  expirationDate?: string;
  credentialId?: string;
  credentialNote: string;
  note?: string;
  credentialUrl?: string;
  pdfUrl?: string;
  imageSrc?: string;
  verificationStatus?: 'ready' | 'incomplete' | 'missing' | 'unverified' | 'private';
  visibility?: 'public' | 'private';
}

export interface TestimonialItem {
  id: string;
  relationship: string;
  quote: string;
  fullName: string;
  jobTitle: string;
  company: string;
  organizationId?: string;
  relatedEmployerId?: string;
  relatedProjectSlug?: string;
  linkedInUrl?: string;
  avatarSrc?: string;
  verified: boolean;
  consentStatus?: 'approved' | 'pending' | 'declined';
  verificationStatus?: 'ready' | 'incomplete' | 'missing' | 'unverified' | 'private';
  visible?: boolean;
}

export type AiDemoId = 'ba-assistant' | 'testing-assistant' | 'erp-knowledge' | 'workflow-orchestration';

export interface AiLayer {
  layer: string;
  title: string;
  description: string;
  items: string[];
  icon: 'person_play' | 'account_tree' | 'deployed_code';
  highlighted?: boolean;
  accentVar?: string;
}

export interface AiApplicationArea {
  id: string;
  tag: string;
  title: string;
  description: string;
  homeDescription: string;
  icon: string;
  accentVar?: string;
  useCases?: string[];
  tools?: string[];
  inputs?: string[];
  outputs?: string[];
  deliverables?: string[];
  relatedProjectSlugs?: string[];
  demoId?: AiDemoId;
}

export interface AiLifecycleStep {
  id?: string;
  step: string;
  title: string;
  application: string;
  output: string;
  toolTag: string;
  professionalActivity?: string;
  aiActivity?: string;
  tools?: string[];
  deliverables?: string[];
  humanGate?: string;
  accentVar?: string;
}

export interface AiSolutionShowcase {
  id: string;
  label: string;
  eyebrow: string;
  metaRight: string;
  title: string;
  description: string;
  coverImage?: string;
  coverAlt?: string;
  previewType: 'chat' | 'testing' | 'ecosystem';
  previewHeading: string;
  previewTags?: string[];
  highlights: { label: string; text: string }[];
  techSlots: string[];
  caseStudySlug: string;
  demoId?: AiDemoId;
}

export interface AiOrchestrationStep {
  id?: string;
  step: string;
  toolLabel?: string;
  title: string;
  detail: string;
  input?: string;
  processing?: string;
  tools?: string[];
  output?: string;
  humanValidation?: string;
  accentVar?: string;
  variant?: 'default' | 'output' | 'human';
}

export interface AiToolItem {
  id: string;
  name: string;
  shortLabel?: string;
  logoSlot: string;
  /** Replaceable local logo path (e.g. "./logos/ai/chatgpt.svg"). Leave empty for clean text fallback. */
  logoSrc?: string;
  role: string;
  description: string;
  workflowLabel: string;
  usageMode?: 'applied' | 'hybrid';
  usageNote?: string;
  useCases?: string[];
  inputs?: string[];
  outputs?: string[];
  relatedCapabilityIds?: string[];
  relatedProjectSlugs?: string[];
  websiteUrl?: string;
  accentVar?: string;
}

export interface AiExplorationTopic {
  id: string;
  title: string;
  description: string;
  focusLabel: string;
  accentVar?: string;
  visible?: boolean;
}

export interface ResponsibleAiPrinciple {
  id: string;
  title: string;
  description: string;
}

export interface AiPlaygroundItem {
  id: string;
  category: 'chatbot' | 'automation' | 'vibe-design' | 'vibe-coding';
  categoryLabel: string;
  status: string;
  title: string;
  description: string;
  previewImage?: string;
  demoUrl?: string;
  githubUrl?: string;
  caseStudySlug?: string;
  verified: boolean;
}
