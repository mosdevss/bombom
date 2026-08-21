import { createFileRoute, Link } from '@tanstack/react-router'

import { fetchServicesWithCheapestTier } from '../../api/services'
import { formatPrice } from '../../utils/formatPrice'

type ServiceRoute = '/services/web-design' | '/services/web-development' | '/services/seo-marketing'

const serviceRouteBySlug: Record<string, ServiceRoute> = {
  'web-design': '/services/web-design',
  'web-development': '/services/web-development',
  'seo-marketing': '/services/seo-marketing',
}

export const Route = createFileRoute('/services/')({
  loader: fetchServicesWithCheapestTier,
  component: ServicesIndex,
})

function ServicesIndex() {
  const services = Route.useLoaderData()

  return (
    <main>
      <h1>Our Services</h1>
      <div className="services-grid">
        {services.map(({ service, cheapestTier }) => (
          <article key={service.id} className="service-card">
            <h2>{service.name}</h2>
            <p>{service.description}</p>
            <p className="service-card-price">
              From {formatPrice(cheapestTier.price)}
              {cheapestTier.billingPeriod === 'monthly' ? '/mo' : ' one-time'}
            </p>
            <Link
              className="button"
              to={serviceRouteBySlug[service.slug]}
            >
              View {service.name}
            </Link>
          </article>
        ))}
      </div>
    </main>
  )
}
