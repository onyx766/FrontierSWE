import type { DomainId } from '@/lib/types';

export const SITE_NAME = 'Onyx // Engineering Network';
export const SITE_SHORT_NAME = 'Onyx';
export const SITE_DESCRIPTION =
  'Senior AI / Full-Stack Engineer. Production AI systems, scalable backends, SaaS products. 6+ years. Available for projects.';

// Order: explicit env var, then Vercel's production domain, then localhost for
// dev. Never fall back to localhost in a production build — crawlers (Discord,
// Slack, LinkedIn) would be handed an og:image URL they cannot reach.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const fallbackUrl =
  process.env.NODE_ENV === 'production'
    ? `https://${vercelHost ?? 'onyxdev766.vercel.app'}`
    : 'http://localhost:3000';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl).replace(/\/$/, '');

/** Homepage sections the 3D world links back to. */
export const sectionHref = {
  projects: '/#projects',
  skills: '/#skills',
  services: '/#services',
  about: '/#about',
  contact: '/#contact',
} as const;

/** Routes that should appear in the sitemap with their relative priority. */
export const staticRoutes: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/world', priority: 0.6 },
];

/** Engineering areas have no pages of their own; they are covered under Skills. */
export function domainHref(_id: DomainId): string {
  return '/#skills';
}
