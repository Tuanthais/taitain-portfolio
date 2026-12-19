import { TestimonialItem } from '../types/portfolio';

/**
 * Centralized recommendations & testimonials registry.
 * Public site displays an entry ONLY when:
 *   verified === true && consentStatus === 'approved' && visible !== false
 * Do NOT fabricate recommendations, names, titles, or quotations.
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: 'rec-unavailable',
    relationship: 'Manager / Lead',
    quote: '',
    fullName: '',
    jobTitle: '',
    company: 'Un-Available',
    organizationId: 'unavailable',
    relatedEmployerId: 'unavailable',
    verified: false,
    consentStatus: 'pending',
    verificationStatus: 'missing',
    visible: false,
  },
  {
    id: 'rec-magenest',
    relationship: 'Client / Stakeholder',
    quote: '',
    fullName: '',
    jobTitle: '',
    company: 'Magenest',
    organizationId: 'magenest',
    relatedEmployerId: 'magenest',
    verified: false,
    consentStatus: 'pending',
    verificationStatus: 'missing',
    visible: false,
  },
  {
    id: 'rec-beehexa',
    relationship: 'Developer / Colleague',
    quote: '',
    fullName: '',
    jobTitle: '',
    company: 'Beehexa',
    organizationId: 'beehexa',
    relatedEmployerId: 'beehexa',
    verified: false,
    consentStatus: 'pending',
    verificationStatus: 'missing',
    visible: false,
  },
];
