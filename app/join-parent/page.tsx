import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinParentForm } from '@/components/site/join-parent-form'

export const metadata: Metadata = {
  title: 'Enquire About a Home Tutor',
  description:
    'Send a home tuition enquiry for your child in Chandrayangutta, Hyderabad. Share the class, subjects, locality and preferred schedule.'
}

export default function JoinParentPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Parent"
        title="Tell us what your student needs"
        description="Share the student’s class, subjects, area and preferred schedule. We’ll review your enquiry and discuss current tutor availability."
        breadcrumbItems={[{ label: 'Join as Parent' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinParentForm />
        </div>
      </section>
    </PageShell>
  )
}
