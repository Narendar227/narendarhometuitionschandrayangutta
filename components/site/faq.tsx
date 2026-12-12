'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FAQS = [
  { q: 'How do I enquire about home tuition?', a: 'Use the parent enquiry form or call us. Include the student’s class, subjects, locality and preferred timings so we can understand the request and discuss possible next steps.' },
  { q: 'Which classes and subjects can I ask about?', a: 'You can enquire about the classes and subjects listed on our website, including Maths, Science, English, languages and social studies. We confirm availability based on the specific requirement.' },
  { q: 'Can you help with different school boards?', a: 'Tell us which curriculum the student follows. We’ll discuss the subject requirements and check whether a suitable tutor is available for that board.' },
  { q: 'Can I request a particular lesson schedule?', a: 'Include your preferred days and times in the enquiry. We’ll discuss whether a tutor is available for that schedule.' },
  { q: 'How are tutor options discussed?', a: 'We start with the student’s class, subject priorities, locality and schedule. From there, we can discuss relevant tutor experience and whether the proposed arrangement fits your needs.' },
  { q: 'What details help us understand the request?', a: 'Share the student’s class, subjects, curriculum, locality and preferred lesson times. You can also mention topics or learning goals to focus on.' },
  { q: 'How much do home tuition sessions cost?', a: 'Fees can depend on the class, subject, schedule and tuition arrangement. Contact us with the student’s requirements so we can discuss the applicable details.' },
  { q: 'How can I contact Narendar Home Tuitions?', a: 'Use the parent enquiry form or contact us by phone. Include the student’s class, subjects and locality so we can discuss your requirements.' },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
      >
        <span className="text-base font-semibold text-brand">{q}</span>
        <span
          className={cn(
            'inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors',
            open ? 'bg-brand text-brand-foreground' : 'bg-secondary text-brand',
          )}
        >
          {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>
      <div
        className={cn(
          'grid transition-all duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section id="faq" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Practical details on subjects, schedules, fees and what to include when you contact us."
          className="mx-auto"
        />

        <div className="mt-12 flex flex-col gap-4">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={faq.q} delay={(i % 4) * 60}>
              <FaqItem q={faq.q} a={faq.a} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
