import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Faq } from '@/components/site/faq'

export const metadata: Metadata = {
  title: 'Home Tuition Questions and Answers',
  description:
    'Answers about home tuition enquiries in Chandrayangutta, including subjects, nearby areas, schedules, fees and how to contact Narendar Home Tuitions.'
}

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Helpful answers"
        title="Home tuition questions, answered"
        description="Find out what to include in an enquiry, which areas to ask about and how to discuss a suitable tuition schedule."
        breadcrumbItems={[{ label: 'FAQ' }]}
      />
      <Faq />
    </PageShell>
  )
}
