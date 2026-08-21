// api/services.ts
import { services, tiers } from '../data/services';
import type { Service, Tier } from '../types';

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

export async function fetchServices(): Promise<Service[]> {
  await delay();
  return services;
}

export async function fetchServiceBySlug(slug: string): Promise<Service> {
  await delay();
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Service not found: ${slug}`);
  return service;
}

export async function fetchTiersByServiceSlug(serviceSlug: string): Promise<Tier[]> {
  await delay();
  return tiers.filter((t) => t.serviceSlug === serviceSlug);
}

export async function fetchTierBySlug(serviceSlug: string, tierSlug: string): Promise<Tier> {
  await delay();
  const tier = tiers.find((t) => t.serviceSlug === serviceSlug && t.slug === tierSlug);
  if (!tier) throw new Error(`Tier not found: ${tierSlug}`);
  return tier;
}

// Cheapest tier per service — used on the services index page
export async function fetchCheapestTierForService(serviceSlug: string): Promise<Tier> {
  await delay();
  const serviceTiers = tiers.filter((t) => t.serviceSlug === serviceSlug);
  const cheapest = serviceTiers.reduce((min, t) => (t.price < min.price ? t : min), serviceTiers[0]);
  if (!cheapest) throw new Error(`No tiers found for service: ${serviceSlug}`);
  return cheapest;
}

// Convenience: fetch every service + its cheapest tier together
export async function fetchServicesWithCheapestTier(): Promise<{ service: Service; cheapestTier: Tier }[]> {
  const allServices = await fetchServices();
  return Promise.all(
    allServices.map(async (service) => ({
      service,
      cheapestTier: await fetchCheapestTierForService(service.slug),
    }))
  );
}
