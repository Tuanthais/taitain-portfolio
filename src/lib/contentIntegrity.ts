import type {
  Project,
  ProjectArtifact,
  ProjectVisualAsset,
  VisualClassification,
} from '../types/portfolio';
import { resolveAssetUrl } from './assetResolver';

/**
 * Matches unfinished editorial placeholder tokens such as:
 * "[Editable placeholder: ...]", "[Placeholder: ...]", "[Period — Editable]",
 * "[Logo]", "[AI Concept]", "[Challenge 1: ...]", etc.
 */
const PLACEHOLDER_PATTERNS: RegExp[] = [
  /editable placeholder/i,
  /\[placeholder/i,
  /\[editable/i,
  /\[period\s*[—-]\s*editable\]/i,
  /\[logo/i,
  /\[challenge\s*\d+/i,
  /\[ai concept\]/i,
  /\[human-in-the-loop\]/i,
  /\[.*placeholder.*\]/i,
  /\[.*slot.*\]/i,
];

/** Returns true if text is wrapped entirely in brackets like "[BRD / FRD / SRS]". */
function isBracketedSlot(trimmed: string): boolean {
  return trimmed.startsWith('[') && trimmed.endsWith(']') && !trimmed.slice(1, -1).includes('[');
}

/** Checks whether a string looks like an unfinished editorial placeholder. */
export function isPlaceholderText(value?: string | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (isBracketedSlot(trimmed)) return true;
  return PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(trimmed));
}

/** Returns true only when text is non-empty and confirmed (not a placeholder). */
export function isConfirmedText(value?: string | null): boolean {
  return !isPlaceholderText(value);
}

/**
 * Returns clean text for public UI display.
 * Unconfirmed placeholders become an empty string in public mode.
 */
export function cleanPublicText(value?: string | null, editorialMode = false): string {
  if (!value) return '';
  if (editorialMode) return value;
  return isPlaceholderText(value) ? '' : value.trim();
}

/**
 * Strips raw bracket placeholder notation from diagram logo slots for clean display.
 * e.g. "[Oracle NetSuite Logo]" -> "" in public mode (node title is shown instead).
 */
export function cleanLogoSlotLabel(label?: string | null, editorialMode = false): string {
  if (!label) return '';
  if (editorialMode) return label;
  const trimmed = label.trim();
  if (isPlaceholderText(trimmed)) return '';
  return trimmed;
}

/**
 * Clean client display name in public mode so raw "[AI Concept]" or "[Human-in-the-Loop]"
 * labels never appear awkwardly on cards or headers.
 */
export function getDisplayClientName(project: Project, editorialMode = false): string {
  if (editorialMode) return project.client;
  if (project.client === '[AI Concept]') return 'AI Concept Initiative';
  if (project.client === '[Human-in-the-Loop AI]') return 'Human-in-the-Loop AI';
  if (isPlaceholderText(project.client)) return project.client.replace(/^\[|\]$/g, '').trim();
  return project.client;
}

/**
 * Only authentic, project-accurate visual classifications are eligible for
 * public project covers and galleries. Illustrative / AI-generated mockups are excluded.
 */
export const APPROVED_REAL_VISUAL_CLASSIFICATIONS: ReadonlySet<VisualClassification> = new Set([
  'actual-screenshot',
  'sanitized-screenshot',
  'ui-prototype',
  'architecture-diagram',
  'process-diagram',
]);

export interface ApprovedCoverInfo {
  src: string;
  alt: string;
  label?: string;
  classification?: VisualClassification;
}

const VISUAL_CLASSIFICATION_LABELS: Record<VisualClassification, string> = {
  'actual-screenshot': 'Actual Screenshot',
  'sanitized-screenshot': 'Sanitized Screenshot',
  'ui-prototype': 'UI/UX Prototype',
  'architecture-diagram': 'Architecture Diagram',
  'process-diagram': 'Process Diagram',
  illustrative: 'Illustrative Visual',
  'concept-demo': 'Concept Demo',
};

/**
 * Returns an approved, publicly displayable real project cover visual,
 * or `null` when no verified real cover exists (triggering the compact logo identity layout).
 */
export function getApprovedProjectCover(project: Project): ApprovedCoverInfo | null {
  if (!project.coverImage || !project.coverImage.trim()) return null;
  if (project.coverIsIllustrative) return null;
  if (project.coverVisibility === 'private') return null;
  if (project.coverApproved !== true) return null;
  if (
    project.coverClassification &&
    !APPROVED_REAL_VISUAL_CLASSIFICATIONS.has(project.coverClassification)
  ) {
    return null;
  }
  const resolved = resolveAssetUrl(project.coverImage);
  if (!resolved) return null;
  return {
    src: resolved,
    alt: project.coverAlt || project.title,
    label:
      project.coverTag ||
      (project.coverClassification
        ? VISUAL_CLASSIFICATION_LABELS[project.coverClassification]
        : undefined),
    classification: project.coverClassification,
  };
}

/**
 * Filters a project's visualAssets to only real, approved, publicly visible assets.
 */
export function getApprovedProjectVisualAssets(
  items?: ProjectVisualAsset[]
): ProjectVisualAsset[] {
  if (!items || items.length === 0) return [];
  return items.filter(
    (item) =>
      Boolean(item.src || item.assetId) &&
      item.visibility !== 'private' &&
      item.verified !== false &&
      item.approved !== false &&
      APPROVED_REAL_VISUAL_CLASSIFICATIONS.has(item.classification)
  );
}

/**
 * Resolves the best organization name for logo display on project cards and case study headers.
 * Uses the client name when it represents a real organization; falls back to the employer
 * (e.g., Un-Available Co., Ltd.) for internal enterprise projects.
 */
export function getProjectIdentityOrgLabel(project: Project, editorialMode = false): string {
  const displayClient = getDisplayClientName(project, editorialMode);
  const lower = displayClient.toLowerCase();
  if (lower.includes('internal enterprise') && project.company) {
    return project.company;
  }
  return displayClient;
}

/** Checks whether an artifact has actual publishable content or an external/asset link. */
export function isArtifactReadyForPublic(artifact: ProjectArtifact): boolean {
  if (artifact.visibility === 'private' || artifact.confidentiality === 'private') return false;
  if (artifact.visibility === 'editorial') return false;
  if (artifact.visibility === 'public') return true;
  const hasMedia = Boolean(
    artifact.imageSrc ||
      artifact.thumbnailSrc ||
      artifact.assetUrl ||
      artifact.downloadUrl ||
      artifact.externalUrl
  );
  if (hasMedia) return true;
  return isConfirmedText(artifact.title) && isConfirmedText(artifact.description);
}

/** Filters artifacts according to public vs. editorial mode. Private artifacts stay excluded in public mode. */
export function getVisibleArtifacts(
  artifacts: ProjectArtifact[],
  editorialMode = false
): ProjectArtifact[] {
  if (editorialMode) return artifacts.filter((a) => a.confidentiality !== 'private');
  return artifacts.filter(isArtifactReadyForPublic);
}

/**
 * Checks if a project mentions excluded/confidential artifacts so we can show
 * a subtle, dignified confidentiality notice instead of raw placeholder boxes.
 */
export function hasConfidentialExcludedArtifacts(project: Project): boolean {
  return project.artifacts.some(
    (a) =>
      /confidential|excluded|internal/i.test(a.description) ||
      /confidential/i.test(a.confidentialityNote || '')
  );
}

/** Returns confirmed related projects prioritized by curated links, category, systems, capabilities, and company. */
export function getSmartRelatedProjects(
  project: Project,
  allProjects: Project[],
  limit = 3
): Project[] {
  const currentSystems = new Set((project.connectedSystems || []).map((s) => s.toLowerCase()));
  const currentCaps = new Set((project.capabilities || []).map((c) => c.toLowerCase()));
  const explicitSet = new Set(project.relatedSlugs);

  const scored = allProjects
    .filter((candidate) => candidate.slug !== project.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === project.category) score += 30;
      if (explicitSet.has(candidate.slug)) score += 18;
      if (project.company && candidate.company && candidate.company === project.company) {
        score += 8;
      }

      for (const sys of candidate.connectedSystems || []) {
        if (currentSystems.has(sys.toLowerCase())) score += 15;
      }
      for (const cap of candidate.capabilities || []) {
        if (currentCaps.has(cap.toLowerCase())) score += 5;
      }
      if (candidate.featuredOnHome) score += 2;

      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.candidate);
}

/** Storage key for preserving Projects discovery state when returning from a Case Study. */
export const PROJECTS_STATE_STORAGE_KEY = 'taitain-projects-filter-state';
