import { createFileRoute, Link } from '@tanstack/react-router'

import { fetchServiceBySlug, fetchTiersByServiceSlug } from '../../../api/services'
import { formatPrice } from '../../../utils/formatPrice'

export const Route = createFileRoute('/services/seo-marketing/')({
  loader: async () => {
    const [service, tiers] = await Promise.all([
      fetchServiceBySlug('seo-marketing'),
      fetchTiersByServiceSlug('seo-marketing'),
    ])
    return { service, tiers }
  },
  component: SeoMarketing,
})

type TierRoute =
  | '/services/seo-marketing/starter'
  | '/services/seo-marketing/growth'
  | '/services/seo-marketing/enterprise'

const tierRouteByName: Record<string, TierRoute> = {
  Starter: '/services/seo-marketing/starter',
  Growth: '/services/seo-marketing/growth',
  Enterprise: '/services/seo-marketing/enterprise',
}

function SeoMarketing() {
  const { service, tiers } = Route.useLoaderData()

  return (
    <main>
      <h1>{service.name}</h1>
      <p>{service.description}</p>
      <div className="services-grid">
        {tiers.map((tier) => (
          <article key={tier.id} className="service-card">
            <h2>{tier.name}</h2>
            <p>{tier.tagline}</p>
            <p className="service-card-price">
              {formatPrice(tier.price)}
              {tier.billingPeriod === 'monthly' ? '/mo' : ' one-time'}
            </p>
            <Link className="button" to={tierRouteByName[tier.name]}>
              View {tier.name}
            </Link>
          </article>
        ))}
      </div>
    </main>
  )
}
