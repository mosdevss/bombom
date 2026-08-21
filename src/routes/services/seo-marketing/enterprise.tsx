import { createFileRoute } from '@tanstack/react-router'

import { fetchTierBySlug } from '../../../api/services'
import { formatPrice } from '../../../utils/formatPrice'

export const Route = createFileRoute('/services/seo-marketing/enterprise')({
  loader: () => fetchTierBySlug('seo-marketing', 'seo-enterprise'),
  component: SeoMarketingEnterprise,
})

function SeoMarketingEnterprise() {
  const tier = Route.useLoaderData()

  return (
    <main>
      {tier.isPopular && <p className="tier-badge">Most Popular</p>}
      <h1>SEO & Digital Marketing — {tier.name}</h1>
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
