import { createFileRoute, Link } from '@tanstack/react-router'

import { fetchServiceBySlug, fetchTiersByServiceSlug } from '../../../api/services'
import { formatPrice } from '../../../utils/formatPrice'

export const Route = createFileRoute('/services/web-design/')({
  loader: async () => {
    const [service, tiers] = await Promise.all([
      fetchServiceBySlug('web-design'),
      fetchTiersByServiceSlug('web-design'),
    ])
    return { service, tiers }
  },
  component: WebDesign,
})

type TierRoute =
  | '/services/web-design/starter'
  | '/services/web-design/growth'
  | '/services/web-design/enterprise'

const tierRouteByName: Record<string, TierRoute> = {
  Starter: '/services/web-design/starter',
  Growth: '/services/web-design/growth',
  Enterprise: '/services/web-design/enterprise',
}

function WebDesign() {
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
