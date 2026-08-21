import { createFileRoute, Link } from '@tanstack/react-router'

import { fetchServiceBySlug, fetchTiersByServiceSlug } from '../../../api/services'
import { formatPrice } from '../../../utils/formatPrice'

export const Route = createFileRoute('/services/web-development/')({
  loader: async () => {
    const [service, tiers] = await Promise.all([
      fetchServiceBySlug('web-development'),
      fetchTiersByServiceSlug('web-development'),
    ])
    return { service, tiers }
  },
  component: WebDevelopment,
})

type TierRoute =
  | '/services/web-development/starter'
  | '/services/web-development/growth'
  | '/services/web-development/enterprise'

const tierRouteByName: Record<string, TierRoute> = {
  Starter: '/services/web-development/starter',
  Growth: '/services/web-development/growth',
  Enterprise: '/services/web-development/enterprise',
}

function WebDevelopment() {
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
