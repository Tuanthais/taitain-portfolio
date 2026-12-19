import type { ProjectCategory } from '../types/portfolio';

export interface AccentToken {
  id: string;
  label: string;
  hexVar: string;
  textClass: string;
  borderClass: string;
  bgSoftClass: string;
  hoverBorderClass: string;
  dotBgClass: string;
  gradientClass: string;
}

export const pillarAccents: Record<string, AccentToken> = {
  technology: {
    id: 'technology',
    label: 'Technology',
    hexVar: 'var(--pillar-tech)',
    textClass: 'text-pillar-tech',
    borderClass: 'border-pillar-tech/35',
    bgSoftClass: 'bg-pillar-tech/10',
    hoverBorderClass: 'hover:border-pillar-tech/60',
    dotBgClass: 'bg-pillar-tech',
    gradientClass: 'from-pillar-tech/15 via-transparent to-transparent',
  },
  business: {
    id: 'business',
    label: 'Business Analysis',
    hexVar: 'var(--pillar-ba)',
    textClass: 'text-pillar-ba',
    borderClass: 'border-pillar-ba/35',
    bgSoftClass: 'bg-pillar-ba/10',
    hoverBorderClass: 'hover:border-pillar-ba/60',
    dotBgClass: 'bg-pillar-ba',
    gradientClass: 'from-pillar-ba/15 via-transparent to-transparent',
  },
  product: {
    id: 'product',
    label: 'Product Ownership',
    hexVar: 'var(--pillar-product)',
    textClass: 'text-pillar-product',
    borderClass: 'border-pillar-product/35',
    bgSoftClass: 'bg-pillar-product/10',
    hoverBorderClass: 'hover:border-pillar-product/60',
    dotBgClass: 'bg-pillar-product',
    gradientClass: 'from-pillar-product/15 via-transparent to-transparent',
  },
  delivery: {
    id: 'delivery',
    label: 'Project Delivery',
    hexVar: 'var(--pillar-delivery)',
    textClass: 'text-pillar-delivery',
    borderClass: 'border-pillar-delivery/35',
    bgSoftClass: 'bg-pillar-delivery/10',
    hoverBorderClass: 'hover:border-pillar-delivery/60',
    dotBgClass: 'bg-pillar-delivery',
    gradientClass: 'from-pillar-delivery/15 via-transparent to-transparent',
  },
  ai: {
    id: 'ai',
    label: 'AI & Automation',
    hexVar: 'var(--pillar-ai)',
    textClass: 'text-pillar-ai',
    borderClass: 'border-pillar-ai/45',
    bgSoftClass: 'bg-pillar-ai/12',
    hoverBorderClass: 'hover:border-pillar-ai/75',
    dotBgClass: 'bg-pillar-ai',
    gradientClass: 'from-pillar-ai/18 via-pillar-tech/8 to-transparent',
  },
};

export const categoryAccents: Record<ProjectCategory, AccentToken> = {
  integration: pillarAccents.technology,
  ecommerce: pillarAccents.product,
  enterprise: pillarAccents.business,
  ai: pillarAccents.ai,
};

export function getPillarAccentById(id: string): AccentToken {
  if (id.includes('tech')) return pillarAccents.technology;
  if (id.includes('business') || id.includes('ba')) return pillarAccents.business;
  if (id.includes('product')) return pillarAccents.product;
  if (id.includes('delivery')) return pillarAccents.delivery;
  if (id.includes('ai')) return pillarAccents.ai;
  return pillarAccents.technology;
}
