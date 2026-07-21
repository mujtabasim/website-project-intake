/**
 * Site Configuration
 * Nexus Corporate Website
 */

export const siteConfig = {
  name: 'Nexus Advisory',
  description: 'Commercial banking advisory firm focused on cash flow lending and treasury management services.',
  contact: {
    email: 'dana.swanson@nexus.com',
    phone: '+1 (555) 019-2834',
    address: '100 Financial Plaza, Suite 500, New York, NY 10005',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/company/nexus-advisory-banking',
    twitter: 'https://twitter.com/nexusadvisory',
  },
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/nexus-discovery/meeting',
};

export type SiteConfig = typeof siteConfig;
