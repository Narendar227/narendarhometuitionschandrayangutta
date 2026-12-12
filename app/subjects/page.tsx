import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Curriculum } from '@/components/site/curriculum'

export const metadata: Metadata = {
  title: 'Subjects for Home Tuition',
  description:
    'Ask about home tuition for core school subjects and curriculum needs in Chandrayangutta, Hyderabad. Tutor availability depends on class, subject and schedule.',
}

export default function SubjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Subjects"
        title="Subject support for school students"
        description="Enquire about Maths, Science, English, languages and other school subjects. We’ll first learn the student’s class and curriculum."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Subjects' },
        ]}
      />
      <Curriculum />
    </PageShell>
  )
}
