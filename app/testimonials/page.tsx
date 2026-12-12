import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Testimonials } from '@/components/site/testimonials'

export const metadata: Metadata = {
  title: 'The Home Tuition Experience',
  description:
    'Learn what to expect when enquiring about one-to-one home tuition in Chandrayangutta: a discussion about learning needs, schedule and tutor availability.'
}

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The learning experience"
        title="What to expect from home tuition"
        description="Start with a conversation about your student’s class, subjects and preferred routine, then discuss suitable options and local availability."
        breadcrumbItems={[{ label: 'Testimonials' }]}
      />
      <Testimonials />
    </PageShell>
  )
}
