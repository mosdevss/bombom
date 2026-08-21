// types.ts
export interface Tier {
  id: string;
  slug: string;
  serviceSlug: string;
  name: string;
  description: string;
  tagline: string;
  price: number;
  billingPeriod: 'one-time' | 'monthly';
  features: string[];
  isPopular?: boolean;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  tierSlugs: string[];
}
