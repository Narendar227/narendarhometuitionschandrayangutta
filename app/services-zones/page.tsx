import { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Home Tuition Areas in South Hyderabad',
  description:
    'Explore home tuition service zones around Chandrayangutta, including Falaknuma, Barkas, Bandlaguda, Jahanuma and nearby South Hyderabad neighborhoods.',
  keywords: [
    'service zones',
    'coverage areas',
    'Hyderabad neighborhoods',
    'home tuition areas',
    'Narendar Home Tuitions',
  ],
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Home Tuition in Chandrayangutta and nearby areas"
        description="Ask about private home tutoring in Chandrayangutta, Falaknuma, Barkas, Bandlaguda, Jahanuma and nearby South Hyderabad neighborhoods. Availability varies by locality."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}
