import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { MapSection } from '@/components/site/map-section'

export const metadata: Metadata = {
  title: 'Contact Our Tuition Team',
  description:
    'Contact Narendar Home Tuitions about home tutoring in Chandrayangutta and nearby Hyderabad neighborhoods. Call or WhatsApp with your enquiry.'
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Let’s discuss your tuition enquiry"
        description="Call or WhatsApp Narendar Home Tuitions with the student’s class, subjects and locality. We’ll talk through your requirement and current availability."
        breadcrumbItems={[{ label: 'Contact Us' }]}
      />
      <MapSection />
    </PageShell>
  )
}
