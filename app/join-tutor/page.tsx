import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinTutorForm } from '@/components/site/join-tutor-form'

export const metadata: Metadata = {
  title: 'Tutor Registration',
  description:
    'Share your teaching subjects, qualifications, experience and preferred areas to register your interest in tutoring with Narendar Home Tuitions.'
}

export default function JoinTutorPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Tutor"
        title="Register your interest in tutoring"
        description="Tell us about your qualifications, subjects, experience and availability. We’ll review your details and get in touch if a suitable opportunity arises."
        breadcrumbItems={[{ label: 'Join as Tutor' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinTutorForm />
        </div>
      </section>
    </PageShell>
  )
}
