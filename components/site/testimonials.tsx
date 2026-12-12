import { Quote } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const TESTIMONIALS = [
  { name: 'Learning at home', role: 'A familiar setting', quote: 'Discuss a home lesson routine that fits the student’s class, subjects and family schedule.', initials: 'LH' },
  { name: 'Focused practice', role: 'One-to-one support', quote: 'Use individual lessons to ask questions, revisit class topics and practise at a comfortable pace.', initials: 'FP' },
  { name: 'Clear communication', role: 'A considered next step', quote: 'Share the student’s learning needs first, then talk through tutor availability and the suitable next steps.', initials: 'CC' },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The learning experience"
          title="A thoughtful start to home tuition"
          description="Every enquiry is a chance to understand the student’s needs, talk through practical options and find out whether a suitable tutor is available."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal
              key={t.name}
              delay={(i % 3) * 100}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <Quote className="size-8 text-gold" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">“{t.quote}”</p>
              <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand font-semibold text-brand-foreground">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
