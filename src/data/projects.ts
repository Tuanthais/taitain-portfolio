import { Project, ProjectCategory } from '../types/portfolio';

export const projectCategoryOptions: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'integration', label: 'System Integration' },
  { id: 'ecommerce', label: 'E-commerce & Digital Products' },
  { id: 'enterprise', label: 'Enterprise Systems' },
  { id: 'ai', label: 'AI Solutions & Automation' },
];

export const projectCategoryOverview = [
  {
    code: '01 · System Integration',
    description: 'ERP, commerce & API consulting across NetSuite, Dynamics 365 F&O, ITG 3S, and SQL Account.',
  },
  {
    code: '02 · E-commerce & Digital',
    description: 'Lead & Supporting BA across multi-brand websites and mobile commerce apps.',
  },
  {
    code: '03 · Enterprise Systems',
    description: 'Internal ERP digitalization, RFID tracking, QC, packing, WMS, and HRM.',
  },
  {
    code: '04 · AI & Automation',
    description: 'Conversational knowledge assistants, n8n test automation, and AI BA workflows.',
  },
];

export const projectsData: Project[] = [
  {
    slug: 'elmich-sapo-netsuite',
    title: 'Sapo & Oracle NetSuite Integration',
    shortTitle: 'Elmich — Sapo & Oracle NetSuite',
    client: 'Elmich',
    clientLogoLabel: '[Elmich Logo]',
    country: 'Vietnam',
    company: 'Beehexa Corporation',
    companyLogoLabel: '[Logo] Beehexa Corporation',
    category: 'integration',
    categoryLabel: 'System Integration',
    role: 'IT Consultant & Developer',
    roleShort: 'Role: IT Consultant & Developer',
    period: 'July 2023 – March 2024',
    sortStartDate: '2023-07',
    featuredPriority: 1,
    summary:
      'Conducted system research, API analysis, and integration development connecting Sapo commerce operations with Oracle NetSuite ERP.',
    featuredOnHome: true,
    defaultHomeVisible: true,
    capabilities: ['API Research', 'System Analysis', 'Data Mapping', 'Integration Development'],
    connectedSystems: ['Sapo', 'Oracle NetSuite'],
    searchKeywords: 'elmich vietnam sapo oracle netsuite integration it consultant developer',
    scope:
      'Integration consulting and development connecting Sapo retail commerce operations with Oracle NetSuite ERP for Elmich (Vietnam), delivered during tenure at Beehexa Corporation (July 2023 – March 2024).',
    existingSystems: 'Sapo (retail & e-commerce operations) and Oracle NetSuite (cloud ERP).',
    contextAndObjectives:
      '[Editable placeholder: Add confirmed business context and non-confidential integration objectives here.]',
    stakeholders:
      '[Editable placeholder: Client operations/IT stakeholders and Beehexa consulting & engineering team.]',
    challenges: [
      {
        title: '[Challenge 1: Cross-System Data Alignment]',
        problemDescription:
          '[Editable placeholder: Describe entity structure differences between Sapo and Oracle NetSuite.]',
        impactAndConstraints:
          '[Editable placeholder: Operational impact and ERP/commerce schema constraints.]',
      },
      {
        title: '[Challenge 2: API & Synchronization Constraints]',
        problemDescription:
          '[Editable placeholder: Describe API authentication, payload behavior, or RESTlet considerations.]',
        impactAndConstraints:
          '[Editable placeholder: Error handling, validation checks, and stakeholder alignment.]',
      },
    ],
    responsibilities: [
      {
        title: 'Technical & System Analysis',
        description: 'Analyzed Sapo and Oracle NetSuite capabilities, records, and data structures.',
      },
      {
        title: 'Technology Consulting',
        description: 'Advised on technical feasibility and integration approaches across both platforms.',
      },
      {
        title: 'API Research & Integration',
        description: 'Researched REST/RESTlet endpoints, payloads, and developed integration connectors.',
      },
      {
        title: 'Solution Design',
        description: 'Contributed to conceptual integration design and field mapping logic.',
      },
      {
        title: 'Implementation Support',
        description: 'Supported development, debugging, and environment configuration tasks.',
      },
      {
        title: 'Testing & Validation',
        description: 'Validated payload behavior and integration edge cases prior to handover.',
      },
    ],
    personalVsTeamScope:
      '[Editable placeholder: Detail your specific personal decisions, modules researched, or technical obstacles resolved independently within the broader Beehexa delivery team.]',
    discoveryPoints: [
      'Existing system analysis (Sapo & Oracle NetSuite)',
      'API & RESTlet research and technical feasibility assessment',
      '[Placeholder: AS-IS process & stakeholder requirement notes]',
      '[Placeholder: Data analysis & risk identification]',
    ],
    diagram: {
      label: 'Illustrative Conceptual Connection (Placeholder)',
      disclaimer: 'No unconfirmed sync directions implied',
      caption:
        'Conceptual representation of integration between Sapo and Oracle NetSuite ERP. Replace with sanitized architecture or sequence diagrams when available.',
      type: 'integration',
      nodes: [
        { logoSlot: '[Sapo Logo]', title: 'Sapo', subtitle: 'Commerce & Retail Operations' },
        { logoSlot: '[Oracle NetSuite Logo]', title: 'Oracle NetSuite', subtitle: 'Cloud ERP System' },
      ],
      bridgeLabel: 'Data Synchronization',
      bridgeSublabel: '(Conceptual Bridge)',
    },
    features: [
      {
        title: 'Data Transformation & Mapping',
        description: '[Editable placeholder: Document field-level mapping rules and normalization logic.]',
      },
      {
        title: 'Validation & Exception Handling',
        description: '[Editable placeholder: Document payload validation checks, error logs, and retry policies.]',
      },
    ],
    artifacts: [
      {
        id: 'api-notes',
        category: 'API Documentation',
        title: '[API Research Notes]',
        description: 'Placeholder for sanitized Sapo & NetSuite endpoint documentation.',
      },
      {
        id: 'mapping-sheet',
        category: 'Data Mapping',
        title: '[Entity Mapping Sheet]',
        description: 'Placeholder for Sapo to Oracle NetSuite field mapping.',
      },
      {
        id: 'test-cases',
        category: 'Test Case',
        title: '[Integration Test Cases]',
        description: 'Placeholder for validation scenarios and edge-case checks.',
      },
    ],
    outcomes: {
      business: '[Editable placeholder: Insert verified business outcomes when available.]',
      technical: '[Editable placeholder: Insert verified technical outcomes when available.]',
      metrics: '[Editable placeholder: Add confirmed quantitative metrics only if verified.]',
    },
    learnings: {
      technical: '[Editable placeholder: Reflections on working across Sapo and Oracle NetSuite.]',
      consulting:
        '[Editable placeholder: Lessons learned in technical consulting, requirement clarity, and cross-team communication.]',
    },
    relatedSlugs: ['next-level-apparel', 'dapharco-sapo-itg3s', 'mimone-shopline-sqlaccount'],
  },
  {
    slug: 'next-level-apparel',
    title: 'Shopify & Microsoft Dynamics 365 F&O Integration',
    shortTitle: 'Next Level Apparel — Shopify & Dynamics 365 F&O',
    client: 'Next Level Apparel',
    clientLogoLabel: '[Next Level Apparel Logo]',
    country: 'United States',
    company: 'Beehexa Corporation',
    companyLogoLabel: '[Logo] Beehexa Corporation',
    category: 'integration',
    categoryLabel: 'System Integration & Technical Consulting',
    role: 'IT Consultant & Developer',
    roleShort: 'Role: IT Consultant & Developer',
    period: 'Feb 2024 – May 2025',
    sortStartDate: '2024-02',
    featuredPriority: 2,
    summary:
      'Data synchronization between Shopify and Microsoft Dynamics 365 Finance & Operations.',
    featuredOnHome: true,
    defaultHomeVisible: true,
    capabilities: ['API Research', 'System Analysis', 'Data Mapping', 'Technical Consulting'],
    connectedSystems: ['Shopify', 'Microsoft Dynamics 365 F&O'],
    connectedSystemShort: ['Shopify', 'Dynamics 365 F&O'],
    searchKeywords:
      'next level apparel united states shopify microsoft dynamics 365 finance operations f&o integration it consultant developer',
    scope:
      'Data synchronization between Shopify and Microsoft Dynamics 365 Finance & Operations for Next Level Apparel (United States), delivered during tenure at Beehexa Corporation (February 2024 – May 2025).',
    existingSystems:
      'Shopify (digital commerce platform) and Microsoft Dynamics 365 Finance & Operations (enterprise ERP).',
    contextAndObjectives:
      '[Editable placeholder: Add confirmed business context and non-confidential integration objectives here.]',
    stakeholders:
      '[Editable placeholder: Client technical/operations stakeholders, Beehexa consulting & engineering team.]',
    challenges: [
      {
        title: '[Challenge 1: Cross-System Data Alignment]',
        problemDescription:
          '[Editable placeholder: Describe data structure differences between e-commerce and ERP entities.]',
        impactAndConstraints:
          '[Editable placeholder: Operational impact and API/schema constraints.]',
      },
      {
        title: '[Challenge 2: Platform API & Workflow Constraints]',
        problemDescription:
          '[Editable placeholder: Describe confirmed API behavior, rate limits, or synchronization edge cases.]',
        impactAndConstraints:
          '[Editable placeholder: Error handling, retry considerations, and stakeholder alignment.]',
      },
    ],
    responsibilities: [
      {
        title: 'Technical & System Analysis',
        description:
          'Analyzed Shopify and Dynamics 365 F&O system capabilities and data structures.',
      },
      {
        title: 'Technology Consulting',
        description: 'Advised on technical feasibility and integration options across both platforms.',
      },
      {
        title: 'API Research & Integration',
        description: 'Researched API endpoints, payloads, and developed integration connectors.',
      },
      {
        title: 'Solution Design',
        description: 'Contributed to conceptual integration design and data mapping logic.',
      },
      {
        title: 'Implementation Support',
        description: 'Supported development, debugging, and configuration tasks.',
      },
      {
        title: 'Testing & Validation',
        description: 'Validated payload behavior and integration edge cases prior to handoff.',
      },
    ],
    personalVsTeamScope:
      '[Editable placeholder: Detail your specific personal decisions, modules researched, or technical obstacles resolved independently within the broader Beehexa delivery team.]',
    discoveryPoints: [
      'Existing system analysis (Shopify & Dynamics 365 F&O)',
      'API research & technical feasibility assessment',
      '[Placeholder: AS-IS process & stakeholder requirement notes]',
      '[Placeholder: Data analysis & risk identification]',
    ],
    diagram: {
      label: 'Illustrative Conceptual Connection (Placeholder)',
      disclaimer: 'No unconfirmed sync directions implied',
      caption:
        'Caption: Conceptual representation of data synchronization between Shopify and Microsoft Dynamics 365 Finance & Operations. Replace with sanitized architecture, sequence, or data flow diagrams when available.',
      type: 'integration',
      nodes: [
        { logoSlot: '[Shopify Logo]', title: 'Shopify', subtitle: 'Digital Commerce Platform' },
        {
          logoSlot: '[Dynamics 365 Logo]',
          title: 'Microsoft Dynamics 365 F&O',
          subtitle: 'Enterprise ERP System',
        },
      ],
      bridgeLabel: 'Data Synchronization',
      bridgeSublabel: '(Conceptual Bridge)',
    },
    features: [
      {
        title: 'Data Transformation & Mapping',
        description:
          '[Editable placeholder: Document field-level mapping rules and schema normalization between systems.]',
      },
      {
        title: 'Validation & Exception Handling',
        description:
          '[Editable placeholder: Document payload validation checks, error logging, and retry policies.]',
      },
    ],
    deliveryNote:
      'This optional reusable block is reserved for projects with confirmed Product Ownership or Project Management responsibilities (scope definition, product backlog, MVP planning, timeline milestones, stakeholder/vendor coordination, and UAT release). Left neutral here so unconfirmed PO/PM responsibilities are not assigned to this engagement.',
    showDeliverySection: false,
    showAiEnablementSection: false,
    artifacts: [
      {
        id: 'nla-api',
        category: 'API Documentation',
        title: '[API Research Notes]',
        description: 'Placeholder for sanitized endpoint & payload documentation.',
      },
      {
        id: 'nla-mapping',
        category: 'Data Mapping',
        title: '[Entity Mapping Sheet]',
        description: 'Placeholder for Shopify to Dynamics 365 F&O field mapping.',
      },
      {
        id: 'nla-tests',
        category: 'Test Case',
        title: '[Integration Test Cases]',
        description: 'Placeholder for validation scenarios and edge-case checks.',
      },
    ],
    outcomes: {
      business: '[Editable placeholder: Insert verified business outcomes when available.]',
      technical: '[Editable placeholder: Insert verified technical outcomes when available.]',
      metrics: '[Editable placeholder: Add confirmed quantitative metrics only if verified.]',
    },
    learnings: {
      technical:
        '[Editable placeholder: Reflections on working across Shopify and Microsoft Dynamics 365 Finance & Operations.]',
      consulting:
        '[Editable placeholder: Lessons learned in technical consulting, requirement clarity, and cross-team communication.]',
    },
    relatedSlugs: ['elmich-sapo-netsuite', 'dapharco-sapo-itg3s', 'mimone-shopline-sqlaccount'],
  },
  {
    slug: 'dapharco-sapo-itg3s',
    title: 'Sapo & ITG 3S ERP Integration',
    shortTitle: 'Dapharco — Sapo & ITG 3S ERP',
    client: 'Dapharco',
    clientLogoLabel: '[Dapharco Logo]',
    country: 'Vietnam',
    company: 'Beehexa Corporation',
    category: 'integration',
    categoryLabel: 'System Integration',
    role: 'IT Consultant & Developer',
    period: 'January 2024 – September 2024',
    sortStartDate: '2024-01',
    featuredPriority: 9,
    summary:
      'Technical consulting and API integration linking Sapo retail workflows with ITG 3S ERP.',
    capabilities: ['System Research', 'API Mapping', 'Integration Delivery', 'Testing & Validation'],
    connectedSystems: ['Sapo', 'ITG 3S ERP'],
    searchKeywords: 'dapharco vietnam sapo itg 3s erp integration it consultant developer',
    scope:
      'System research, API mapping, and technical delivery linking Sapo retail workflows with ITG 3S ERP for Dapharco (Vietnam).',
    existingSystems: 'Sapo (retail commerce) and ITG 3S ERP.',
    contextAndObjectives:
      '[Editable placeholder: Add confirmed business context and non-confidential objectives.]',
    stakeholders: '[Editable placeholder: Client IT/operations team and Beehexa delivery team.]',
    challenges: [
      {
        title: '[Challenge 1: Retail-to-ERP Schema Alignment]',
        problemDescription: '[Editable placeholder: Add confirmed schema or workflow alignment notes.]',
        impactAndConstraints: '[Editable placeholder: Operational and technical constraints.]',
      },
    ],
    responsibilities: [
      { title: 'System Research', description: 'Evaluated Sapo and ITG 3S ERP API capabilities.' },
      { title: 'API Mapping & Delivery', description: 'Defined entity mapping and supported connector implementation.' },
      { title: 'Testing & Validation', description: 'Verified synchronized records and edge-case responses.' },
    ],
    personalVsTeamScope:
      '[Editable placeholder: Describe personal contribution versus broader delivery team scope.]',
    discoveryPoints: [
      'Existing system analysis (Sapo & ITG 3S ERP)',
      'API documentation inspection and endpoint feasibility',
    ],
    diagram: {
      label: 'Illustrative Conceptual Connection (Placeholder)',
      disclaimer: 'No unconfirmed sync directions implied',
      caption: 'Conceptual representation linking Sapo retail workflows with ITG 3S ERP.',
      type: 'integration',
      nodes: [
        { logoSlot: '[Sapo Logo]', title: 'Sapo', subtitle: 'Retail Platform' },
        { logoSlot: '[ITG 3S ERP Logo]', title: 'ITG 3S ERP', subtitle: 'Enterprise Resource Planning' },
      ],
      bridgeLabel: 'Data Synchronization',
      bridgeSublabel: '(Conceptual Bridge)',
    },
    features: [
      {
        title: 'API Integration & Data Mapping',
        description: '[Editable placeholder: Document confirmed mapping and synchronization rules.]',
      },
    ],
    artifacts: [
      { id: 'dapharco-api', category: 'API Documentation', title: '[API Research Notes]', description: 'Sanitized endpoint analysis placeholder.' },
      { id: 'dapharco-map', category: 'Data Mapping', title: '[Entity Mapping Sheet]', description: 'Field mapping documentation placeholder.' },
    ],
    outcomes: {
      business: '[Editable placeholder: Add verified business outcomes.]',
      technical: '[Editable placeholder: Add verified technical outcomes.]',
      metrics: '[Editable placeholder: Add confirmed quantitative metrics only if verified.]',
    },
    learnings: {
      technical: '[Editable placeholder: Technical insights from Sapo & ITG 3S ERP.]',
      consulting: '[Editable placeholder: Consulting and delivery takeaways.]',
    },
    relatedSlugs: ['elmich-sapo-netsuite', 'next-level-apparel', 'mimone-shopline-sqlaccount'],
  },
  {
    slug: 'mimone-shopline-sqlaccount',
    title: 'Shopline & SQL Account Integration',
    shortTitle: 'Mimone — Shopline & SQL Account',
    client: 'Mimone',
    clientLogoLabel: '[Mimone Logo]',
    country: 'Malaysia',
    company: 'Beehexa Corporation',
    category: 'integration',
    categoryLabel: 'System Integration',
    role: 'IT Consultant & Developer',
    period: 'July 2024 – May 2025',
    sortStartDate: '2024-07',
    featuredPriority: 10,
    summary:
      'Integration analysis and development connecting Shopline e-commerce with SQL Account.',
    capabilities: ['Integration Analysis', 'API Exploration', 'Cross-Border Collaboration'],
    connectedSystems: ['Shopline', 'SQL Account'],
    searchKeywords: 'mimone malaysia shopline sql account integration it consultant developer',
    scope:
      'Remote cross-border integration engagement connecting Shopline e-commerce with SQL Account for Mimone (Malaysia).',
    existingSystems: 'Shopline (e-commerce platform) and SQL Account (accounting system).',
    contextAndObjectives: '[Editable placeholder: Add confirmed business context and objectives.]',
    stakeholders: '[Editable placeholder: Malaysia client stakeholders and Beehexa engineering team.]',
    challenges: [
      {
        title: '[Challenge 1: Commerce-to-Accounting Data Alignment]',
        problemDescription: '[Editable placeholder: Add confirmed entity mapping and tax/accounting constraints.]',
        impactAndConstraints: '[Editable placeholder: Operational impact and API considerations.]',
      },
    ],
    responsibilities: [
      { title: 'Integration Analysis', description: 'Researched Shopline and SQL Account APIs and data structures.' },
      { title: 'Technical Implementation', description: 'Developed and validated integration logic supporting order and accounting alignment.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Specify individual vs. team deliverables.]',
    discoveryPoints: [
      'Shopline & SQL Account API exploration',
      'Cross-border stakeholder requirement alignment',
    ],
    diagram: {
      label: 'Illustrative Conceptual Connection (Placeholder)',
      disclaimer: 'No unconfirmed sync directions implied',
      caption: 'Conceptual representation connecting Shopline e-commerce with SQL Account.',
      type: 'integration',
      nodes: [
        { logoSlot: '[Shopline Logo]', title: 'Shopline', subtitle: 'E-commerce Storefront' },
        { logoSlot: '[SQL Account Logo]', title: 'SQL Account', subtitle: 'Accounting System' },
      ],
      bridgeLabel: 'Data Synchronization',
      bridgeSublabel: '(Conceptual Bridge)',
    },
    features: [
      {
        title: 'Synchronization Logic',
        description: '[Editable placeholder: Document confirmed mapping and exception handling rules.]',
      },
    ],
    artifacts: [
      { id: 'mimone-spec', category: 'API Documentation', title: '[API Integration Notes]', description: 'Sanitized documentation placeholder.' },
    ],
    outcomes: {
      business: '[Editable placeholder: Add verified business outcomes.]',
      technical: '[Editable placeholder: Add verified technical outcomes.]',
      metrics: '[Editable placeholder: Add confirmed quantitative metrics only if verified.]',
    },
    learnings: {
      technical: '[Editable placeholder: Key learnings from Shopline & SQL Account.]',
      consulting: '[Editable placeholder: Lessons from remote collaboration with Malaysia stakeholders.]',
    },
    relatedSlugs: ['next-level-apparel', 'elmich-sapo-netsuite', 'dapharco-sapo-itg3s'],
  },
  {
    slug: 'abbott-ecommerce',
    title: 'Multi-Brand E-commerce Website',
    shortTitle: 'Abbott (5 Brands) — E-commerce',
    client: 'Abbott (5 Brands)',
    clientLogoLabel: '[Abbott Logo]',
    company: 'Magenest JSC',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Digital',
    role: 'Lead Business Analyst',
    roleShort: 'Role: Lead BA',
    period: '[Period — Editable]',
    featuredPriority: 3,
    summary:
      'Led requirement analysis, functional specifications, and stakeholder alignment across five Abbott brand storefronts.',
    featuredOnHome: true,
    defaultHomeVisible: true,
    capabilities: ['Requirement Analysis', 'Functional Specs', 'Multi-Brand Scope', 'Stakeholder Alignment'],
    searchKeywords: 'abbott 5 brands ecommerce website lead ba business analyst magenest',
    scope:
      'Enterprise multi-brand e-commerce website initiative spanning five Abbott brand storefronts, delivered at Magenest JSC.',
    existingSystems: 'Enterprise e-commerce storefront architecture across five brand sites.',
    contextAndObjectives: '[Editable placeholder: Add confirmed multi-brand objectives.]',
    stakeholders: '[Editable placeholder: Client brand stakeholders, design, dev, and QA teams.]',
    challenges: [
      {
        title: '[Challenge 1: Multi-Brand Consistency & Requirements]',
        problemDescription: '[Editable placeholder: Describe aligning shared features vs. brand-specific needs.]',
        impactAndConstraints: '[Editable placeholder: Governance and release coordination considerations.]',
      },
    ],
    responsibilities: [
      { title: 'Requirement Analysis', description: 'Elicited and structured requirements across five brand storefronts.' },
      { title: 'Functional Specifications', description: 'Authored BRD, FRD, and SRS specifications for engineering teams.' },
      { title: 'Stakeholder Alignment', description: 'Facilitated reviews, scope decisions, and UAT walkthroughs.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Clarify Lead BA ownership within the Magenest project team.]',
    discoveryPoints: [
      'Cross-brand requirement discovery workshops',
      'Functional scope alignment across five storefronts',
    ],
    features: [
      { title: 'Multi-Brand Storefront Flows', description: '[Editable placeholder: Document core user journeys and business rules.]' },
    ],
    artifacts: [
      { id: 'abbott-brd', category: 'Specification', title: '[BRD / FRD / SRS]', description: 'Confidential client documents excluded.' },
    ],
    outcomes: {
      business: '[Editable placeholder: Insert verified business outcomes.]',
      technical: '[Editable placeholder: Insert verified technical outcomes.]',
      metrics: '[Editable placeholder: Add confirmed metrics only if verified.]',
    },
    learnings: {
      technical: '[Editable placeholder: Multi-brand e-commerce platform insights.]',
      consulting: '[Editable placeholder: Stakeholder management learnings.]',
    },
    relatedSlugs: ['jollibee-ecommerce', 'lavie-d2c', 'menas-ecommerce'],
  },
  {
    slug: 'jollibee-ecommerce',
    title: 'E-commerce Website & Mobile App',
    shortTitle: 'Jollibee — Web & App',
    client: 'Jollibee',
    clientLogoLabel: '[Jollibee Logo]',
    company: 'Magenest JSC',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Digital',
    role: 'Lead Business Analyst',
    roleShort: 'Role: Lead BA',
    period: '[Period — Editable]',
    featuredPriority: 4,
    summary:
      'Defined digital ordering journeys, business rules, and functional specifications across web and mobile customer channels.',
    featuredOnHome: true,
    defaultHomeVisible: false,
    capabilities: ['Customer Journeys', 'Business Rules', 'Functional Specs', 'Web & Mobile Commerce'],
    searchKeywords: 'jollibee ecommerce website mobile app lead ba business analyst',
    scope: 'Omnichannel digital ordering experience across web storefront and mobile application.',
    existingSystems: 'Web e-commerce platform and customer mobile application.',
    contextAndObjectives: '[Editable placeholder: Add confirmed ordering channel objectives.]',
    stakeholders: '[Editable placeholder: Client product stakeholders, UX, dev, and QA teams.]',
    challenges: [
      {
        title: '[Challenge 1: Web & Mobile Ordering Alignment]',
        problemDescription: '[Editable placeholder: Describe omnichannel ordering and business rule alignment.]',
        impactAndConstraints: '[Editable placeholder: Consistency and UX considerations.]',
      },
    ],
    responsibilities: [
      { title: 'Customer Journey Analysis', description: 'Mapped digital ordering flows across web and mobile channels.' },
      { title: 'Business Rules & Specs', description: 'Documented functional specifications and edge cases.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Specify Lead BA responsibilities.]',
    discoveryPoints: ['Web and mobile customer journey analysis', 'Functional scope validation'],
    features: [
      { title: 'Omnichannel Ordering Flows', description: '[Editable placeholder: Document core ordering and checkout rules.]' },
    ],
    artifacts: [
      { id: 'jollibee-srs', category: 'Specification', title: '[Functional Specification]', description: 'Sanitized documentation placeholder.' },
    ],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified quantitative metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Web and mobile commerce learnings.]',
      consulting: '[Editable placeholder: Cross-team coordination learnings.]',
    },
    relatedSlugs: ['abbott-ecommerce', 'lavie-d2c', 'menas-ecommerce'],
  },
  {
    slug: 'lavie-d2c',
    title: 'E-commerce Website & Mobile App',
    shortTitle: 'La Vie D2C — Web & App',
    client: 'La Vie D2C',
    clientLogoLabel: '[La Vie Logo]',
    company: 'Magenest JSC',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Digital',
    role: 'Lead Business Analyst',
    roleShort: 'Role: Lead BA',
    period: '[Period — Editable]',
    featuredPriority: 11,
    summary:
      'Led business analysis, D2C ordering requirements, and UAT alignment across website and mobile application channels.',
    capabilities: ['Requirement Discovery', 'D2C Ordering Flows', 'UAT Alignment'],
    searchKeywords: 'la vie lavie d2c ecommerce website mobile app lead ba business analyst',
    scope: 'Direct-to-consumer e-commerce website and mobile application.',
    existingSystems: 'D2C web storefront and mobile application.',
    contextAndObjectives: '[Editable placeholder: Add confirmed D2C commerce objectives.]',
    stakeholders: '[Editable placeholder: Client team, design, development, and QA.]',
    challenges: [
      {
        title: '[Challenge 1: D2C Ordering Requirements]',
        problemDescription: '[Editable placeholder: Add confirmed challenge description.]',
        impactAndConstraints: '[Editable placeholder: Add confirmed impact and constraints.]',
      },
    ],
    responsibilities: [
      { title: 'Requirement Discovery', description: 'Led stakeholder elicitation and D2C workflow mapping.' },
      { title: 'UAT Alignment', description: 'Coordinated functional specs and UAT verification across channels.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Clarify individual Lead BA ownership.]',
    discoveryPoints: ['D2C ordering workflow mapping', 'Cross-channel requirement validation'],
    features: [{ title: 'D2C Channel Flows', description: '[Editable placeholder: Document core rules.]' }],
    artifacts: [{ id: 'lavie-doc', category: 'Specification', title: '[BRD / FRD Placeholder]', description: 'Confidential files excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: D2C architecture reflections.]',
      consulting: '[Editable placeholder: Stakeholder communication reflections.]',
    },
    relatedSlugs: ['abbott-ecommerce', 'jollibee-ecommerce', 'menas-ecommerce'],
  },
  {
    slug: 'menas-ecommerce',
    title: 'E-commerce Website & Mobile App',
    shortTitle: 'Menas — Web & App',
    client: 'Menas',
    clientLogoLabel: '[Menas Logo]',
    company: 'Magenest JSC',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Digital',
    role: 'Lead Business Analyst',
    roleShort: 'Role: Lead BA',
    period: '[Period — Editable]',
    featuredPriority: 12,
    summary:
      'Owned requirement discovery, functional specifications, and cross-team coordination for web and mobile retail experiences.',
    capabilities: ['Requirement Discovery', 'Functional Specs', 'Cross-Team Coordination'],
    searchKeywords: 'menas ecommerce website mobile app lead ba business analyst',
    scope: 'Retail e-commerce website and mobile application.',
    existingSystems: 'Web commerce storefront and mobile retail app.',
    contextAndObjectives: '[Editable placeholder: Add confirmed retail commerce objectives.]',
    stakeholders: '[Editable placeholder: Client retail team and Magenest delivery team.]',
    challenges: [
      {
        title: '[Challenge 1: Retail Experience Specifications]',
        problemDescription: '[Editable placeholder: Describe confirmed business or technical challenges.]',
        impactAndConstraints: '[Editable placeholder: Add constraints.]',
      },
    ],
    responsibilities: [
      { title: 'Requirement Discovery', description: 'Conducted stakeholder interviews and requirement structuring.' },
      { title: 'Cross-Team Coordination', description: 'Aligned design, engineering, and QA around functional specs.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Specify Lead BA ownership.]',
    discoveryPoints: ['Retail customer journey analysis', 'Functional spec authoring'],
    features: [{ title: 'Web & Mobile Retail Flows', description: '[Editable placeholder: Feature specs.]' }],
    artifacts: [{ id: 'menas-doc', category: 'Specification', title: '[SRS Placeholder]', description: 'Confidential files excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Technical insights.]',
      consulting: '[Editable placeholder: Consulting insights.]',
    },
    relatedSlugs: ['abbott-ecommerce', 'jollibee-ecommerce', 'hoasen-ecommerce'],
  },
  {
    slug: 'mmvn-ecommerce',
    title: 'E-commerce Website',
    shortTitle: 'MMVN — E-commerce Website',
    client: 'MMVN (MM Mega Market)',
    clientLogoLabel: '[MMVN Logo]',
    company: 'Magenest JSC',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Digital',
    role: 'Supporting Business Analyst',
    roleShort: 'Role: Supporting BA',
    period: '[Period — Editable]',
    featuredPriority: 15,
    summary:
      'Supported requirement documentation, feature analysis, and UAT validation for the wholesale e-commerce website.',
    capabilities: ['Requirement Documentation', 'Feature Analysis', 'UAT Validation'],
    searchKeywords: 'mmvn mm mega market vietnam ecommerce website supporting ba business analyst',
    scope: 'Enterprise wholesale e-commerce website initiative.',
    existingSystems: 'Wholesale e-commerce web platform.',
    contextAndObjectives: '[Editable placeholder: Add confirmed wholesale commerce context.]',
    stakeholders: '[Editable placeholder: Lead BA, client team, dev & QA.]',
    challenges: [
      {
        title: '[Challenge 1: Wholesale Feature Analysis]',
        problemDescription: '[Editable placeholder: Add confirmed challenge details.]',
        impactAndConstraints: '[Editable placeholder: Constraints and trade-offs.]',
      },
    ],
    responsibilities: [
      { title: 'Requirement Documentation', description: 'Supported specification updates and documentation clarity.' },
      { title: 'UAT Validation', description: 'Assisted feature analysis and UAT test verification.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Clarify Supporting BA role within the team.]',
    discoveryPoints: ['Feature analysis support', 'UAT scenario validation'],
    features: [{ title: 'Wholesale Web Features', description: '[Editable placeholder: Feature rules.]' }],
    artifacts: [{ id: 'mmvn-doc', category: 'UAT & Docs', title: '[Documentation Placeholder]', description: 'Confidential files excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Technical insights.]',
      consulting: '[Editable placeholder: Delivery learnings.]',
    },
    relatedSlugs: ['hoasen-ecommerce', 'abbott-ecommerce', 'lavie-d2c'],
  },
  {
    slug: 'hoasen-ecommerce',
    title: 'E-commerce Website & Mobile App',
    shortTitle: 'Hoa Sen — Web & App',
    client: 'Hoa Sen',
    clientLogoLabel: '[Hoa Sen Logo]',
    company: 'Magenest JSC',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Digital',
    role: 'Supporting Business Analyst',
    roleShort: 'Role: Supporting BA',
    period: '[Period — Editable]',
    featuredPriority: 16,
    summary:
      'Supported functional specifications, user story refinement, and testing across website and mobile commerce channels.',
    capabilities: ['Functional Specs', 'User Story Refinement', 'Testing Support'],
    searchKeywords: 'hoa sen ecommerce website mobile app supporting ba business analyst',
    scope: 'Digital commerce website and mobile application.',
    existingSystems: 'Web commerce storefront and mobile application.',
    contextAndObjectives: '[Editable placeholder: Add confirmed business context.]',
    stakeholders: '[Editable placeholder: Lead BA, client team, engineering & QA.]',
    challenges: [
      {
        title: '[Challenge 1: User Story & Testing Alignment]',
        problemDescription: '[Editable placeholder: Add confirmed challenges.]',
        impactAndConstraints: '[Editable placeholder: Add constraints.]',
      },
    ],
    responsibilities: [
      { title: 'Functional Specifications', description: 'Supported specification drafting and user story refinement.' },
      { title: 'Testing Support', description: 'Assisted functional validation across web and mobile channels.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Clarify Supporting BA scope.]',
    discoveryPoints: ['User story refinement', 'Cross-channel test alignment'],
    features: [{ title: 'Commerce Channel Specs', description: '[Editable placeholder: Feature rules.]' }],
    artifacts: [{ id: 'hoasen-doc', category: 'Specification', title: '[User Stories Placeholder]', description: 'Confidential files excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Technical insights.]',
      consulting: '[Editable placeholder: Collaboration insights.]',
    },
    relatedSlugs: ['mmvn-ecommerce', 'abbott-ecommerce', 'menas-ecommerce'],
  },
  {
    slug: 'enterprise-rfid-tracking',
    title: 'RFID Production Tracking',
    shortTitle: 'RFID Production Tracking',
    client: 'Internal Enterprise',
    clientLogoLabel: '[Internal Enterprise]',
    company: 'Un-Available Co., Ltd.',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    badgeLabel: 'Enterprise Initiative',
    role: 'Business Analyst',
    roleShort: 'Role: Business Analyst',
    period: 'Enterprise ERP & Digital Transformation',
    featuredPriority: 5,
    summary:
      'Process modeling and functional specifications for RFID-based work-in-progress tracking across manufacturing stages.',
    featuredOnHome: true,
    defaultHomeVisible: true,
    capabilities: ['Process Modeling', 'Functional Specs', 'RFID Workflows', 'UAT Coordination'],
    erpModules: ['Production Tracking', 'RFID Checkpoints', 'Enterprise ERP'],
    searchKeywords: 'enterprise erp digital transformation rfid production tracking business analyst',
    scope:
      'Internal enterprise digitalization for shop-floor production tracking across manufacturing stages.',
    existingSystems: 'Enterprise ERP platform and RFID tracking workflows.',
    contextAndObjectives: '[Editable placeholder: Add non-confidential operational objectives.]',
    stakeholders: '[Editable placeholder: Production operations, management, IT & vendor teams.]',
    challenges: [
      {
        title: '[Challenge 1: Work-in-Progress Visibility]',
        problemDescription: '[Editable placeholder: Describe non-confidential tracking challenges.]',
        impactAndConstraints: '[Editable placeholder: Shop-floor workflow and hardware/ERP constraints.]',
      },
    ],
    responsibilities: [
      { title: 'Process Modeling', description: 'Mapped AS-IS and TO-BE RFID shop-floor production stages.' },
      { title: 'Functional Specs', description: 'Authored detailed business rules and functional requirements.' },
      { title: 'UAT Coordination', description: 'Guided stakeholder validation and acceptance checks.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Clarify individual BA / PO support responsibilities.]',
    discoveryPoints: ['Shop-floor workflow discovery', 'RFID checkpoint mapping'],
    features: [{ title: 'Stage Tracking Rules', description: '[Editable placeholder: Non-confidential workflow logic.]' }],
    artifacts: [{ id: 'rfid-flow', category: 'Process Diagram', title: '[Sanitized Process Flow]', description: 'Internal/confidential artifacts excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Manufacturing & RFID learnings.]',
      consulting: '[Editable placeholder: Enterprise change management learnings.]',
    },
    relatedSlugs: ['enterprise-efficiency-qc', 'enterprise-packing-wms-rfid', 'enterprise-mobile-hrm'],
  },
  {
    slug: 'enterprise-efficiency-qc',
    title: 'Production Efficiency & Quality Control',
    shortTitle: 'Production Efficiency & QC',
    client: 'Internal Enterprise',
    clientLogoLabel: '[Internal Enterprise]',
    company: 'Un-Available Co., Ltd.',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    badgeLabel: 'Enterprise Initiative',
    role: 'Business Analyst',
    roleShort: 'Role: Business Analyst',
    period: 'Enterprise ERP & Digital Transformation',
    featuredPriority: 13,
    summary:
      'Defined operational reporting requirements for Production Efficiency Reporting and structured inspection workflows for Quality Control Management.',
    capabilities: ['Reporting Requirements', 'QC Workflow Design', 'Business Rules'],
    erpModules: ['Production Efficiency Reporting', 'Quality Control Management'],
    searchKeywords:
      'enterprise erp digital transformation production efficiency reporting quality control management business analyst',
    scope:
      'Internal enterprise initiatives for Production Efficiency Reporting and Quality Control Management.',
    existingSystems: 'Enterprise ERP and operational reporting modules.',
    contextAndObjectives: '[Editable placeholder: Add non-confidential objectives.]',
    stakeholders: '[Editable placeholder: Manufacturing, QC leads, executives, and vendors.]',
    challenges: [
      {
        title: '[Challenge 1: Structured Reporting & Inspection Workflows]',
        problemDescription: '[Editable placeholder: Add non-confidential context.]',
        impactAndConstraints: '[Editable placeholder: Data accuracy and operational usability constraints.]',
      },
    ],
    responsibilities: [
      { title: 'Reporting Requirements', description: 'Defined operational KPIs and report structure requirements.' },
      { title: 'QC Workflow Design', description: 'Structured inspection stages, exceptions, and approval rules.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Individual vs. team contributions.]',
    discoveryPoints: ['Efficiency reporting discovery', 'QC inspection workflow modeling'],
    features: [{ title: 'Inspection & Reporting Logic', description: '[Editable placeholder: Non-confidential logic.]' }],
    artifacts: [{ id: 'qc-spec', category: 'Functional Spec', title: '[QC Workflow Placeholder]', description: 'Internal/confidential artifacts excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Technical insights.]',
      consulting: '[Editable placeholder: Stakeholder alignment insights.]',
    },
    relatedSlugs: ['enterprise-rfid-tracking', 'enterprise-packing-wms-rfid', 'enterprise-mobile-hrm'],
  },
  {
    slug: 'enterprise-packing-wms-rfid',
    title: 'Packing, Shipment & Warehouse RFID',
    shortTitle: 'Packing, Shipment & Warehouse RFID',
    client: 'Internal Enterprise',
    clientLogoLabel: '[Internal Enterprise]',
    company: 'Un-Available Co., Ltd.',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    badgeLabel: 'Enterprise Initiative',
    role: 'Business Analyst',
    roleShort: 'Role: Business Analyst',
    period: 'Enterprise ERP & Digital Transformation',
    featuredPriority: 14,
    summary:
      'Functional specifications covering Packing & Shipment Management and Finished Goods Warehouse RFID Tracking workflows.',
    capabilities: ['Process Modeling', 'Functional Specs', 'Warehouse & Dispatch'],
    erpModules: ['Packing & Shipment', 'Finished Goods WMS', 'RFID Tracking'],
    searchKeywords:
      'enterprise erp digital transformation packing shipment management finished goods warehouse rfid tracking business analyst',
    scope:
      'Internal enterprise initiatives for Packing & Shipment Management and Finished Goods Warehouse RFID Tracking.',
    existingSystems: 'Enterprise ERP, packing/dispatch operations, and warehouse RFID tracking.',
    contextAndObjectives: '[Editable placeholder: Add non-confidential objectives.]',
    stakeholders: '[Editable placeholder: Warehouse operations, logistics, management, and IT.]',
    challenges: [
      {
        title: '[Challenge 1: Warehouse & Dispatch Coordination]',
        problemDescription: '[Editable placeholder: Describe non-confidential warehouse challenges.]',
        impactAndConstraints: '[Editable placeholder: Operational accuracy and throughput constraints.]',
      },
    ],
    responsibilities: [
      { title: 'Process Modeling', description: 'Mapped packing, shipment, and finished-goods RFID flows.' },
      { title: 'Functional Specifications', description: 'Defined validation rules, exception flows, and UAT checks.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Individual vs. team scope.]',
    discoveryPoints: ['Warehouse process walkthroughs', 'Dispatch & RFID checkpoint mapping'],
    features: [{ title: 'Packing & Warehouse Logic', description: '[Editable placeholder: Rules placeholder.]' }],
    artifacts: [{ id: 'wms-flow', category: 'Process Diagram', title: '[Sanitized Dispatch Flow]', description: 'Internal/confidential artifacts excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Warehouse RFID insights.]',
      consulting: '[Editable placeholder: Cross-functional delivery insights.]',
    },
    relatedSlugs: ['enterprise-rfid-tracking', 'enterprise-efficiency-qc', 'enterprise-mobile-hrm'],
  },
  {
    slug: 'enterprise-mobile-hrm',
    title: 'Customer Mobile App & HRM Implementation',
    shortTitle: 'Customer Mobile App & HRM',
    client: 'Internal Enterprise',
    clientLogoLabel: '[Internal Enterprise]',
    company: 'Un-Available Co., Ltd.',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    badgeLabel: 'Enterprise Initiative',
    role: 'Business Analyst',
    roleShort: 'Role: Business Analyst',
    period: 'Enterprise ERP & Digital Transformation',
    featuredPriority: 17,
    summary:
      'Requirement analysis, product ownership support, and UAT delivery across a Customer-facing Mobile Application and HRM Implementation.',
    capabilities: ['Requirement Analysis', 'Product & Delivery Support', 'Vendor Coordination'],
    erpModules: ['Customer Mobile App', 'HRM Implementation'],
    searchKeywords:
      'enterprise erp digital transformation customer facing mobile application hrm implementation business analyst',
    scope:
      'Internal enterprise initiatives for a Customer-facing Mobile Application and HRM Implementation.',
    existingSystems: 'Mobile application platform and enterprise HRM system.',
    contextAndObjectives: '[Editable placeholder: Add non-confidential objectives.]',
    stakeholders: '[Editable placeholder: HR department, customer-facing teams, vendors, and executives.]',
    challenges: [
      {
        title: '[Challenge 1: Stakeholder & Vendor Coordination]',
        problemDescription: '[Editable placeholder: Describe non-confidential alignment challenges.]',
        impactAndConstraints: '[Editable placeholder: Timeline, adoption, and vendor delivery constraints.]',
      },
    ],
    responsibilities: [
      { title: 'Requirement Analysis', description: 'Gathered and prioritized user and HR requirements.' },
      { title: 'Product & Delivery Support', description: 'Coordinated backlog refinement, vendor follow-up, and UAT.' },
    ],
    personalVsTeamScope: '[Editable placeholder: Individual vs. team responsibilities.]',
    discoveryPoints: ['Customer app UX discovery', 'HRM business rule analysis'],
    features: [{ title: 'Mobile & HRM Core Modules', description: '[Editable placeholder: Rules placeholder.]' }],
    artifacts: [{ id: 'hrm-doc', category: 'Functional Spec', title: '[Sanitized Specs Placeholder]', description: 'Internal/confidential artifacts excluded.' }],
    outcomes: {
      business: '[Editable placeholder: Verified business outcomes.]',
      technical: '[Editable placeholder: Verified technical outcomes.]',
      metrics: '[Editable placeholder: Verified metrics.]',
    },
    learnings: {
      technical: '[Editable placeholder: Mobile & HRM platform insights.]',
      consulting: '[Editable placeholder: Vendor management learnings.]',
    },
    relatedSlugs: ['enterprise-rfid-tracking', 'enterprise-efficiency-qc', 'enterprise-packing-wms-rfid'],
  },
  {
    slug: 'erp-ai-knowledge-assistant',
    title: 'ERP AI Knowledge Assistant',
    shortTitle: 'ERP AI Knowledge Assistant',
    client: '[AI Concept]',
    clientLogoLabel: '[AI Assistant]',
    category: 'ai',
    categoryLabel: 'AI Solutions & Automation',
    role: 'Solution Design & AI Enablement',
    roleShort: 'Role: Solution Design & AI Enablement',
    period: 'AI Innovation Lab',
    featuredPriority: 7,
    summary:
      'Designed to help enterprise users access system knowledge and operational guidance through a conversational AI interface.',
    featuredOnHome: true,
    defaultHomeVisible: true,
    solutionStatus: 'conceptual',
    solutionStatusNote: 'Conceptual solution framing — not claimed as a live production deployment.',
    capabilities: ['Knowledge Structuring', 'Conversational UX', 'Human-in-the-Loop AI'],
    searchKeywords: 'ai solutions automation erp ai knowledge assistant conversational chatbot',
    scope:
      'Conversational AI supporting enterprise users with system knowledge, SOPs, user guides, and operational guidance.',
    existingSystems: 'Structured enterprise documentation (SOPs, user guides, FAQ knowledge).',
    contextAndObjectives:
      'Reduce repetitive operational inquiries and make system instructions easier to find through guided Q&A.',
    stakeholders: 'Enterprise end users, internal support teams, and operational leads.',
    challenges: [
      {
        title: 'Knowledge Fragmentation Across Documents',
        problemDescription:
          'System guides, SOPs, and operational FAQs live across scattered documents, slowing self-service lookup.',
        impactAndConstraints:
          'Requires structured knowledge curation and clear boundaries so responses remain accurate and grounded.',
      },
    ],
    responsibilities: [
      { title: 'Knowledge Structuring', description: 'Organized SOPs, guides, and FAQ references for retrieval.' },
      { title: 'Interaction Flow Design', description: 'Defined guided conversational Q&A steps and fallback clarity.' },
      { title: 'Solution Framing', description: 'Balanced usability, confidentiality, and human oversight.' },
    ],
    personalVsTeamScope:
      'Concept design, knowledge structuring, and interaction framing led as an AI enablement initiative.',
    discoveryPoints: [
      'Cataloging common operational user questions',
      'Structuring SOP and user-guide reference snippets',
    ],
    diagram: {
      label: 'Conceptual Interaction Flow',
      disclaimer: 'Architecture & model slot editable',
      caption: 'Conceptual conversational flow pairing structured enterprise SOPs with human-reviewed guidance.',
      type: 'workflow',
      nodes: [
        { logoSlot: 'SOURCE', title: 'SOPs & User Guides', subtitle: 'Curated Knowledge Base' },
        { logoSlot: 'ASSISTANT', title: 'AI Knowledge Assistant', subtitle: 'Guided Operational Q&A' },
      ],
      bridgeLabel: 'Grounded Retrieval',
      bridgeSublabel: '(Human-Curated)',
    },
    features: [
      { title: 'Guided Step-by-Step Responses', description: 'References operational steps and SOP context clearly.' },
      { title: 'Confidentiality Boundaries', description: 'Restricts source content to approved non-sensitive guides.' },
    ],
    aiArchitecture: {
      input: 'Approved non-sensitive SOPs, user guides, and operational FAQ documentation.',
      processing: 'Structured knowledge curation paired with guided retrieval-based Q&A framing.',
      output: 'Step-by-step operational guidance referencing relevant source procedures.',
      humanGate: 'Human review remains required for policy changes, exceptions, and unverified edge cases.',
      limitations: [
        'Accuracy depends directly on clean, current, and non-contradictory source documentation.',
        'Confidential or regulated enterprise data must stay excluded from unapproved external tools.',
      ],
      improvements: [
        'Introduce source-document freshness reviews and clear citation links per answer.',
        'Define formal escalation paths to functional specialists for edge-case queries.',
      ],
    },
    showAiEnablementSection: true,
    aiEnablementNote: 'Human review remains required for policy changes and unverified edge cases.',
    artifacts: [
      { id: 'ai-kb-flow', category: 'Workflow Design', title: '[Conversation Flow Spec]', description: 'Editable slot for sanitized Q&A examples.' },
    ],
    outcomes: {
      business: '[Editable placeholder: Add verified adoption or inquiry-reduction outcomes.]',
      technical: '[Editable placeholder: Add verified architecture/model details when finalized.]',
      metrics: '[Editable placeholder: Add confirmed quantitative metrics only if verified.]',
    },
    learnings: {
      technical: 'Clean source structuring matters as much as prompt phrasing for reliable Q&A.',
      consulting: 'Clear user expectations and escalation paths build trust in internal AI assistants.',
    },
    relatedSlugs: ['ai-testing-assistant', 'ai-business-analysis-workflow', 'enterprise-rfid-tracking'],
  },
  {
    slug: 'ai-testing-assistant',
    title: 'AI-powered Testing Assistant',
    shortTitle: 'AI-powered Testing Assistant',
    client: 'n8n · AI Tools',
    clientLogoLabel: '[Logo] n8n',
    category: 'ai',
    categoryLabel: 'AI Solutions & Automation',
    role: 'Workflow & Automation Design',
    roleShort: 'Role: Workflow & Automation Design',
    period: 'AI Innovation Lab',
    featuredPriority: 6,
    summary:
      'Intelligent workflow automation built with n8n and AI tools to support structured system testing and QA preparation.',
    featuredOnHome: true,
    defaultHomeVisible: true,
    solutionStatus: 'prototype',
    solutionStatusNote: 'Built as an assistant workflow — never an autonomous release gate.',
    capabilities: ['n8n Automation', 'Prompt Structuring', 'QA Preparation', 'Human Review Gate'],
    connectedSystems: ['n8n', 'AI Tools'],
    searchKeywords: 'ai solutions automation testing assistant n8n workflow',
    scope:
      'Custom AI-assisted testing workflow built with n8n to support structured QA and UAT preparation.',
    existingSystems: 'n8n workflow automation with structured requirement inputs.',
    contextAndObjectives:
      'Accelerate test scenario drafting and edge-case brainstorming while keeping BA and QA sign-off mandatory.',
    stakeholders: 'Business Analysts, QA engineers, and UAT reviewers.',
    challenges: [
      {
        title: 'Repetitive QA Scenario Drafting',
        problemDescription:
          'Translating requirements and acceptance criteria into thorough positive, negative, and edge-case tests takes significant manual preparation.',
        impactAndConstraints:
          'AI-generated scenarios require structured prompts and human review before execution.',
      },
    ],
    responsibilities: [
      { title: 'Workflow Design', description: 'Designed end-to-end n8n automation connecting inputs to structured drafts.' },
      { title: 'Prompt Structuring', description: 'Defined consistent templates for acceptance criteria and edge cases.' },
      { title: 'Validation Checkpoint', description: 'Embedded mandatory human BA/QA review prior to test execution.' },
    ],
    personalVsTeamScope: 'Workflow orchestration, prompt design, and n8n configuration.',
    discoveryPoints: [
      'Mapping requirement-to-test-case handoff format',
      'Defining human-in-the-loop QA checkpoints',
    ],
    diagram: {
      label: 'n8n Testing Workflow (Conceptual)',
      disclaimer: 'Human-in-the-Loop QA Review',
      caption: 'Structured flow from requirement & acceptance criteria through n8n AI drafting to human QA verification.',
      type: 'workflow',
      nodes: [
        { logoSlot: 'INPUT', title: 'Requirements & AC', subtitle: 'Structured Specs' },
        { logoSlot: 'CHECKPOINT', title: 'Human QA & BA Review', subtitle: 'Verified Test Cases' },
      ],
      bridgeLabel: 'n8n AI Workflow',
      bridgeSublabel: '(Scenario Drafting)',
    },
    features: [
      { title: 'Structured Test Drafting', description: 'Generates organized scenarios aligned with acceptance criteria.' },
      { title: 'Human Review Gate', description: 'All scenarios pass BA and QA verification before execution.' },
    ],
    aiArchitecture: {
      input: 'Structured functional requirements and acceptance criteria.',
      processing: 'Multi-node n8n automation applying consistent prompt templates for positive, negative, and edge-case scenarios.',
      output: 'Drafted test scenarios organized for Business Analyst and QA review.',
      humanGate: 'Mandatory human BA and QA verification prior to any test execution or release sign-off.',
      limitations: [
        'Does not replace exploratory testing, domain judgment, or formal QA sign-off.',
        'Draft quality depends heavily on clarity and completeness of input acceptance criteria.',
      ],
      improvements: [
        'Refine discrete prompt stages to improve repeatability across complex business rules.',
        'Add standardized test-case export templates once validated for specific delivery teams.',
      ],
    },
    showAiEnablementSection: true,
    aiEnablementNote: 'Built with n8n and designed strictly as an assistant—not an autonomous release gate.',
    artifacts: [
      { id: 'n8n-qa-slot', category: 'Workflow Artifact', title: '[QA Artifact Slot]', description: 'Placeholder for sanitized n8n workflow canvas screenshot.' },
    ],
    outcomes: {
      business: '[Editable placeholder: Add verified QA cycle improvements when measured.]',
      technical: '[Editable placeholder: Add sanitized workflow node metrics when available.]',
      metrics: '[Editable placeholder: Add confirmed quantitative metrics only if verified.]',
    },
    learnings: {
      technical: 'Breaking prompt stages into discrete n8n nodes improves reviewability and consistency.',
      consulting: 'Positioning AI as a QA co-pilot keeps ownership squarely with engineering and BA teams.',
    },
    relatedSlugs: ['erp-ai-knowledge-assistant', 'ai-business-analysis-workflow', 'next-level-apparel'],
  },
  {
    slug: 'ai-business-analysis-workflow',
    title: 'AI-powered Business Analysis Workflow',
    shortTitle: 'AI-powered BA Workflow',
    client: '[Human-in-the-Loop AI]',
    clientLogoLabel: '[Human-in-the-Loop]',
    category: 'ai',
    categoryLabel: 'AI Solutions & Automation',
    role: 'BA & AI Workflow Architect',
    roleShort: 'Role: BA & AI Workflow Architect',
    period: 'AI Innovation Lab',
    featuredPriority: 8,
    summary:
      'Integration of AI tools with human validation for requirement analysis, documentation, process modeling, UI/UX design, and technical research.',
    featuredOnHome: true,
    defaultHomeVisible: false,
    solutionStatus: 'applied',
    solutionStatusNote: 'Applied personal operating workflow with manual BA validation at every handoff.',
    capabilities: ['AI Orchestration', 'Requirement Analysis', 'UI/UX Prototyping', 'Human Validation'],
    connectedSystems: ['ChatGPT', 'NotebookLM', 'Google Stitch', 'Base44'],
    searchKeywords:
      'ai solutions automation business analysis workflow requirement documentation process modeling ui ux',
    scope:
      'Interconnected multi-tool BA workflow integrating AI tools with human validation across discovery, documentation, modeling, UI/UX design, and rapid prototyping.',
    existingSystems: 'ChatGPT, Google NotebookLM, Google Stitch, Figma, Base44, and n8n.',
    contextAndObjectives:
      'Combine specialized AI tools at each stage of the BA lifecycle while preserving human judgment, data accuracy, and confidentiality.',
    stakeholders: 'Business Analysts, Product Owners, UI/UX designers, and engineering teams.',
    challenges: [
      {
        title: 'Tool Fragmentation & Review Quality',
        problemDescription:
          'Using disconnected AI prompts without structured handoffs creates inconsistent specs and misses critical edge cases.',
        impactAndConstraints:
          'Requires explicit stage checkpoints and confidentiality hygiene before handing deliverables to teams.',
      },
    ],
    responsibilities: [
      { title: 'Workflow Architecture', description: 'Mapped 9 structured steps from source docs to validated deliverables.' },
      { title: 'Human-in-the-Loop Governance', description: 'Enforced review gates for business logic, feasibility, and data privacy.' },
    ],
    personalVsTeamScope: 'Designed and continuously refined as a personal professional operating workflow.',
    discoveryPoints: [
      'Matching specialized AI tools to distinct BA deliverables',
      'Standardizing handoff formats between research, specs, and UI prototypes',
    ],
    diagram: {
      label: 'Conceptual Multi-Tool BA Ecosystem',
      disclaimer: 'Conceptual · Not Direct API Sync Across All Tools',
      caption: 'Human-validated progression linking research synthesis, specs, UI/UX prototyping, and QA workflows.',
      type: 'workflow',
      nodes: [
        { logoSlot: '[NotebookLM · ChatGPT]', title: 'Research & Specs', subtitle: 'Discovery & Documentation' },
        { logoSlot: '[Stitch · Base44 · n8n]', title: 'Prototype & Validate', subtitle: 'UI, App & Human Review' },
      ],
      bridgeLabel: 'Human-in-the-Loop',
      bridgeSublabel: '(BA Checkpoints)',
    },
    features: [
      { title: 'Specialized Tool Orchestration', description: 'NotebookLM for synthesis, ChatGPT for analysis/specs, Stitch/Figma for UI, Base44 for prototypes, n8n for QA flows.' },
      { title: 'Confidentiality First', description: 'Sensitive client data is sanitized or excluded from external AI tools.' },
    ],
    aiArchitecture: {
      input: 'Sanitized source notes, stakeholder objectives, and non-confidential domain references.',
      processing: 'Specialized tool progression: NotebookLM for synthesis, ChatGPT for analysis/specs, Stitch/Figma for UI concepts, Base44 for prototypes, and n8n for QA flows.',
      output: 'Drafted research summaries, structured specification outlines, UI concepts, and test preparation flows.',
      humanGate: 'Every deliverable is reviewed and validated by the Business Analyst for logic, feasibility, and privacy before sharing.',
      limitations: [
        'Conceptual progression across tools — not direct automated API sync between every platform.',
        'Sensitive client records must remain sanitized or excluded from external AI environments.',
      ],
      improvements: [
        'Standardize reusable prompt checklists and handoff templates between discovery and UI stages.',
        'Track measurable review turnaround carefully before citing any quantitative gains.',
      ],
    },
    showAiEnablementSection: true,
    aiEnablementNote: 'Every artifact is curated and verified by the Business Analyst before stakeholder delivery.',
    artifacts: [
      { id: 'ba-eco-doc', category: 'Deliverable Flow', title: '[BRD / FRD / SRS Templates]', description: 'Editable template flow placeholder.' },
      { id: 'ba-eco-ui', category: 'Prototyping', title: '[UI & App Prototype Flow]', description: 'Sanitized design handoff placeholder.' },
    ],
    outcomes: {
      business: '[Editable placeholder: Add verified delivery acceleration outcomes when measured.]',
      technical: '[Editable placeholder: Add workflow refinements.]',
      metrics: '[Editable placeholder: Add confirmed quantitative metrics only if verified.]',
    },
    learnings: {
      technical: 'Each AI tool excels at a distinct layer of discovery, specification, design, or validation.',
      consulting: 'Human domain judgment remains the decisive layer between AI speed and real business value.',
    },
    relatedSlugs: ['erp-ai-knowledge-assistant', 'ai-testing-assistant', 'enterprise-rfid-tracking'],
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projectsData.find((p) => p.slug === slug);

export const getRelatedProjects = (project: Project): Project[] =>
  project.relatedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is Project => Boolean(item));
