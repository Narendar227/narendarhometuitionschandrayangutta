import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Services } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'

export const metadata: Metadata = {
  title: 'Home Tuition Services',
  description:
    'See how private home tuition can support schoolwork, concept practice and exam revision in Chandrayangutta and nearby Hyderabad neighborhoods.',
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Tuition support for everyday learning"
        description="Explore one-to-one home tuition, subject guidance and exam practice. Tell us what your student needs and we’ll discuss suitable options."
        breadcrumbItems={[{ label: 'Services' }]}
      />
      <Services />
      <HowItWorks />
    </PageShell>
  )
}
