import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { WhyChooseUs } from '@/components/site/why-choose-us'

export const metadata: Metadata = {
  title: 'Choosing Home Tuition in Chandrayangutta',
  description:
    'Explore one-to-one home tuition, subject-focused support and schedule options in Chandrayangutta. Ask about local tutor availability and fees.'
}

export default function WhyChooseUsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="A considered approach"
        title="Home tuition that starts with your student"
        description="Tell us about the student’s class, subjects and preferred routine. We’ll discuss practical options and whether a suitable tutor is available."
        breadcrumbItems={[{ label: 'Why Choose Us' }]}
      />
      <WhyChooseUs />
    </PageShell>
  )
}
