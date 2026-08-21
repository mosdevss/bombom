// data/services.ts
import type { Service, Tier } from '../types';

export const services: Service[] = [
  {
    id: 'svc_1',
    slug: 'web-design',
    name: 'Web Design',
    description:
      'Custom, responsive website design tailored to your brand — from wireframes to pixel-perfect UI ready for development.',
    icon: 'Palette',
    tierSlugs: ['design-starter', 'design-growth', 'design-enterprise'],
  },
  {
    id: 'svc_2',
    slug: 'web-development',
    name: 'Web Development',
    description:
      'Full-stack build and deployment of fast, accessible, SEO-friendly websites and web apps using modern frameworks.',
    icon: 'Code2',
    tierSlugs: ['dev-starter', 'dev-growth', 'dev-enterprise'],
  },
  {
    id: 'svc_3',
    slug: 'seo-marketing',
    name: 'SEO & Digital Marketing',
    description:
      'Ongoing search optimization, content strategy, and analytics to grow organic traffic and conversions.',
    icon: 'TrendingUp',
    tierSlugs: ['seo-starter', 'seo-growth', 'seo-enterprise'],
  },
];

export const tiers: Tier[] = [
  // Web Design
  {
    id: 'tier_1',
    slug: 'design-starter',
    serviceSlug: 'web-design',
    name: 'Starter',
    description:
      'A lightweight design package for small businesses that need a clean, professional look without a large scope.',
    tagline: 'A clean, professional design for small sites',
    price: 7500,
    billingPeriod: 'one-time',
    features: ['Up to 5 page designs', '1 revision round', 'Mobile-responsive layouts', 'Delivered in Figma'],
  },
  {
    id: 'tier_2',
    slug: 'design-growth',
    serviceSlug: 'web-design',
    name: 'Growth',
    description:
      'A comprehensive design engagement for growing brands, including a reusable component system and interactive prototypes.',
    tagline: 'For growing brands that need a full design system',
    price: 19500,
    billingPeriod: 'one-time',
    features: ['Up to 15 page designs', '3 revision rounds', 'Custom design system & components', 'Interactive prototype', 'Basic brand guidelines'],
    isPopular: true,
  },
  {
    id: 'tier_3',
    slug: 'design-enterprise',
    serviceSlug: 'web-design',
    name: 'Enterprise',
    description:
      'A fully dedicated design partnership for complex, multi-product organizations with ongoing research and testing needs.',
    tagline: 'End-to-end design for complex, multi-product sites',
    price: 55000,
    billingPeriod: 'one-time',
    features: ['Unlimited page designs', 'Unlimited revisions', 'Full design system + component library', 'UX research & user testing', 'Dedicated design lead'],
  },

  // Web Development
  {
    id: 'tier_4',
    slug: 'dev-starter',
    serviceSlug: 'web-development',
    name: 'Starter',
    description:
      'A straightforward build for small sites that need to go live quickly without custom backend work.',
    tagline: 'A fast, static site built to spec',
    price: 15000,
    billingPeriod: 'one-time',
    features: ['Up to 5 pages built', 'Responsive implementation', 'Basic SEO setup', 'Deployed to hosting of your choice'],
  },
  {
    id: 'tier_5',
    slug: 'dev-growth',
    serviceSlug: 'web-development',
    name: 'Growth',
    description:
      'A full development package for businesses that need CMS-driven content and integrations with third-party tools.',
    tagline: 'Dynamic sites with CMS and integrations',
    price: 45000,
    billingPeriod: 'one-time',
    features: ['Up to 15 pages built', 'CMS integration', 'Third-party API integrations', 'Performance optimization', '30 days post-launch support'],
    isPopular: true,
  },
  {
    id: 'tier_6',
    slug: 'dev-enterprise',
    serviceSlug: 'web-development',
    name: 'Enterprise',
    description:
      'A dedicated engineering team building and scaling custom web applications with production-grade infrastructure.',
    tagline: 'Custom web applications at scale',
    price: 120000,
    billingPeriod: 'one-time',
    features: ['Custom web app development', 'Scalable architecture', 'CI/CD pipeline setup', 'Dedicated dev team', '90 days post-launch support'],
  },

  // SEO & Marketing
  {
    id: 'tier_7',
    slug: 'seo-starter',
    serviceSlug: 'seo-marketing',
    name: 'Starter',
    description:
      'An entry-level SEO package to establish solid technical and on-page foundations for a new or growing site.',
    tagline: 'Foundational SEO for new sites',
    price: 4500,
    billingPeriod: 'monthly',
    features: ['Keyword research', 'On-page SEO audit', 'Monthly reporting'],
  },
  {
    id: 'tier_8',
    slug: 'seo-growth',
    serviceSlug: 'seo-marketing',
    name: 'Growth',
    description:
      'An active content and outreach program designed to build authority and steadily grow organic rankings.',
    tagline: 'Active content and link-building strategy',
    price: 12500,
    billingPeriod: 'monthly',
    features: ['Everything in Starter', '4 blog posts/month', 'Link-building outreach', 'Competitor analysis', 'Bi-weekly reporting'],
    isPopular: true,
  },
  {
    id: 'tier_9',
    slug: 'seo-enterprise',
    serviceSlug: 'seo-marketing',
    name: 'Enterprise',
    description:
      'A full-funnel growth program combining organic SEO, paid campaigns, and conversion optimization with a dedicated strategist.',
    tagline: 'Full-funnel growth marketing program',
    price: 28000,
    billingPeriod: 'monthly',
    features: ['Everything in Growth', 'Paid ad campaign management', 'Conversion rate optimization', 'Dedicated account strategist', 'Weekly reporting & strategy calls'],
  },
];
