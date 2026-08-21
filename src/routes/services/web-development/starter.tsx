import { createFileRoute } from '@tanstack/react-router'

import { fetchTierBySlug } from '../../../api/services'
import { formatPrice } from '../../../utils/formatPrice'

export const Route = createFileRoute('/services/web-development/starter')({
  loader: () => fetchTierBySlug('web-development', 'dev-starter'),
  component: WebDevelopmentStarter,
})

function WebDevelopmentStarter() {
  const tier = Route.useLoaderData()

  return (
    <main>
      {tier.isPopular && <p className="tier-badge">Most Popular</p>}
      <h1>Web Development — {tier.name}</h1>
      <p className="tier-tagline">{tier.tagline}</p>
      <p>{tier.description}</p>
      <p className="service-card-price">
        {formatPrice(tier.price)}
        {tier.billingPeriod === 'monthly' ? '/mo' : ' one-time'}
      </p>
      <ul>
        {tier.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </main>
  )
}
