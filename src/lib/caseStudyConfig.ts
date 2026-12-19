import type { ProjectCategory, ProjectSectionKey, ProjectSolutionStatus } from '../types/portfolio';

export interface SectionLabelConfig {
  eyebrow: string;
  title: string;
  tocLabel: string;
}

export interface CategoryCaseStudyConfig {
  categoryLabel: string;
  focusSummary: string;
  sections: Record<ProjectSectionKey, SectionLabelConfig>;
}

export const solutionStatusMeta: Record<
  ProjectSolutionStatus,
  { label: string; description: string; accentVar: string }
> = {
  applied: {
    label: 'Applied Workflow',
    description: 'Actively used in personal analysis and documentation workflows with human review.',
    accentVar: 'var(--pillar-ba)',
  },
  prototype: {
    label: 'Workflow Prototype',
    description: 'Structured prototype built to assist preparation; human QA/BA sign-off remains required.',
    accentVar: 'var(--pillar-tech)',
  },
  conceptual: {
    label: 'Conceptual Solution',
    description: 'Solution architecture and interaction concept; not claimed as a production deployment.',
    accentVar: 'var(--pillar-ai)',
  },
};

export const categoryCaseStudyConfig: Record<ProjectCategory, CategoryCaseStudyConfig> = {
  integration: {
    categoryLabel: 'System Integration',
    focusSummary:
      'Focused on existing system research, API feasibility, conceptual integration architecture, data mapping considerations, and validation prior to handover.',
    sections: {
      overview: {
        eyebrow: 'Overview & Context',
        title: 'Business & Technical Context',
        tocLabel: 'Overview & Context',
      },
      challenges: {
        eyebrow: 'Challenges',
        title: 'Integration & Data Challenges',
        tocLabel: 'Challenges',
      },
      role: {
        eyebrow: 'My Role & Scope',
        title: 'My Role & Personal Contributions',
        tocLabel: 'My Role & Contributions',
      },
      discovery: {
        eyebrow: 'System & API Research',
        title: 'System Research & API Feasibility',
        tocLabel: 'System & API Research',
      },
      'solution-design': {
        eyebrow: 'Integration Architecture',
        title: 'Conceptual Integration Architecture',
        tocLabel: 'Integration Architecture',
      },
      features: {
        eyebrow: 'Mapping & Validation',
        title: 'Data Mapping, Validation & Exception Handling',
        tocLabel: 'Mapping & Validation',
      },
      delivery: {
        eyebrow: 'Delivery Scope',
        title: 'Testing & Handover Considerations',
        tocLabel: 'Testing & Handover',
      },
      artifacts: {
        eyebrow: 'Artifacts',
        title: 'Technical Documentation & Artifacts',
        tocLabel: 'Artifact Gallery',
      },
      outcomes: {
        eyebrow: 'Outcomes',
        title: 'Outcomes & Business Value',
        tocLabel: 'Outcomes & Value',
      },
      learnings: {
        eyebrow: 'Reflections',
        title: 'Key Technical & Consulting Learnings',
        tocLabel: 'Key Learnings',
      },
    },
  },
  ecommerce: {
    categoryLabel: 'E-commerce & Digital Products',
    focusSummary:
      'Focused on business objectives, customer journeys, functional specifications, multi-channel consistency, stakeholder alignment, and UAT delivery.',
    sections: {
      overview: {
        eyebrow: 'Business Objectives',
        title: 'Product Context & Scope',
        tocLabel: 'Product Context',
      },
      challenges: {
        eyebrow: 'Challenges',
        title: 'Channel & Requirement Challenges',
        tocLabel: 'Challenges',
      },
      role: {
        eyebrow: 'My Role & Scope',
        title: 'My Role & Personal Contributions',
        tocLabel: 'My Role & Contributions',
      },
      discovery: {
        eyebrow: 'Requirement Discovery',
        title: 'Discovery & Customer Journeys',
        tocLabel: 'Discovery & Journeys',
      },
      'solution-design': {
        eyebrow: 'Product Experience',
        title: 'Storefront & Channel Previews',
        tocLabel: 'Channel Previews',
      },
      features: {
        eyebrow: 'Functional Specs',
        title: 'Key Features & Business Rules',
        tocLabel: 'Features & Rules',
      },
      delivery: {
        eyebrow: 'Product Delivery',
        title: 'Stakeholder Alignment, UAT & Delivery',
        tocLabel: 'UAT & Delivery',
      },
      artifacts: {
        eyebrow: 'Artifacts',
        title: 'Product & Specification Artifacts',
        tocLabel: 'Artifact Gallery',
      },
      outcomes: {
        eyebrow: 'Outcomes',
        title: 'Outcomes & Business Value',
        tocLabel: 'Outcomes & Value',
      },
      learnings: {
        eyebrow: 'Reflections',
        title: 'Key Product & BA Learnings',
        tocLabel: 'Key Learnings',
      },
    },
  },
  enterprise: {
    categoryLabel: 'Enterprise Systems',
    focusSummary:
      'Focused on operational problem analysis, AS-IS/TO-BE business workflows, ERP module rules, stakeholder and vendor coordination, and safe non-confidential documentation.',
    sections: {
      overview: {
        eyebrow: 'Operational Context',
        title: 'Enterprise Initiative Overview',
        tocLabel: 'Operational Context',
      },
      challenges: {
        eyebrow: 'Operational Problems',
        title: 'Process & Transformation Challenges',
        tocLabel: 'Operational Problems',
      },
      role: {
        eyebrow: 'My Role & Scope',
        title: 'My Role & Personal Contributions',
        tocLabel: 'My Role & Contributions',
      },
      discovery: {
        eyebrow: 'Process Analysis',
        title: 'Business Process Analysis & Discovery',
        tocLabel: 'Process Analysis',
      },
      'solution-design': {
        eyebrow: 'Workflow Design',
        title: 'AS-IS & TO-BE Workflow Architecture',
        tocLabel: 'Workflow Design',
      },
      features: {
        eyebrow: 'Functional Design',
        title: 'Functional Scope, Modules & Rules',
        tocLabel: 'Functional Design',
      },
      delivery: {
        eyebrow: 'Implementation',
        title: 'Delivery, Training & User Adoption',
        tocLabel: 'Delivery & Adoption',
      },
      artifacts: {
        eyebrow: 'Artifacts',
        title: 'Process & System Artifacts',
        tocLabel: 'Artifact Gallery',
      },
      outcomes: {
        eyebrow: 'Outcomes',
        title: 'Outcomes & Business Value',
        tocLabel: 'Outcomes & Value',
      },
      learnings: {
        eyebrow: 'Reflections',
        title: 'Key Enterprise & Change Learnings',
        tocLabel: 'Key Learnings',
      },
    },
  },
  ai: {
    categoryLabel: 'AI Solutions & Automation',
    focusSummary:
      'Focused on problem framing, workflow architecture, input/output boundaries, human-in-the-loop validation, honest maturity labeling, and practical limitations.',
    sections: {
      overview: {
        eyebrow: 'Problem & Opportunity',
        title: 'AI Solution Context & Scope',
        tocLabel: 'Problem & Opportunity',
      },
      challenges: {
        eyebrow: 'Workflow Friction',
        title: 'Key Challenges & Guardrails',
        tocLabel: 'Challenges & Guardrails',
      },
      role: {
        eyebrow: 'My Role & Scope',
        title: 'My Role & Personal Contributions',
        tocLabel: 'My Role & Contributions',
      },
      discovery: {
        eyebrow: 'Solution Framing',
        title: 'Design Principles & Preparation',
        tocLabel: 'Solution Framing',
      },
      'solution-design': {
        eyebrow: 'Workflow Architecture',
        title: 'AI Workflow, Input/Output & Human Gate',
        tocLabel: 'Workflow Architecture',
      },
      features: {
        eyebrow: 'Use Cases',
        title: 'Core Capabilities & Practical Use Cases',
        tocLabel: 'Capabilities & Use Cases',
      },
      delivery: {
        eyebrow: 'Governance & Limits',
        title: 'Limitations & Improvement Opportunities',
        tocLabel: 'Limits & Opportunities',
      },
      artifacts: {
        eyebrow: 'Artifacts',
        title: 'Demonstrations & Workflow Artifacts',
        tocLabel: 'Artifact Gallery',
      },
      outcomes: {
        eyebrow: 'Outcomes',
        title: 'Outcomes & Business Value',
        tocLabel: 'Outcomes & Value',
      },
      learnings: {
        eyebrow: 'Reflections',
        title: 'Key AI & Workflow Learnings',
        tocLabel: 'Key Learnings',
      },
    },
  },
};
