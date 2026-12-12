import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { About } from '@/components/site/about'

export const metadata: Metadata = {
  title: 'About Our Home Tuition Service',
  description:
    'Get to know Narendar Home Tuitions, a local home tuition service for families in Chandrayangutta and nearby South Hyderabad neighborhoods.',
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="Home tuition built around family needs"
        description="We help families explore private tuition at home by listening to each student’s class, subjects, locality and preferred schedule."
        breadcrumbItems={[{ label: 'About Us' }]}
      />
      <About />
    </PageShell>
  )
}
