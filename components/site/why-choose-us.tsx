import {
  Award,
  BadgeCheck,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  IndianRupee,
  UserRound,
  Users,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FEATURES = [
  {
    icon: Award,
    title: 'Subject-aware tutor options',
    desc: 'Tell us the student’s class and subjects so we can discuss tutors with relevant teaching experience, subject to availability.',
  },
  {
    icon: BadgeCheck,
    title: 'A considered match',
    desc: 'We discuss the student’s needs and tutor availability before a family decides on next steps.',
  },
  {
    icon: UserRound,
    title: 'One-to-one attention',
    desc: 'Individual tuition gives the student space to ask questions and work through topics at their own pace.',
  },
  {
    icon: CalendarClock,
    title: 'A schedule that works',
    desc: 'Share your preferred days and times so we can check whether a suitable tutor is available.'
  },
  {
    icon: IndianRupee,
    title: 'Fees discussed clearly',
    desc: 'Tuition fees depend on the class, subjects, schedule and arrangement; ask us for details based on your enquiry.'
  },
  {
    icon: BrainCircuit,
    title: 'Space to ask questions',
    desc: 'One-to-one lessons give students time to revisit topics, clarify doubts and practise concepts.'
  },
  {
    icon: ClipboardCheck,
    title: 'Support around schoolwork',
    desc: 'Discuss homework, upcoming assessments and the topics where the student would value extra guidance.'
  },
  {
    icon: Users,
    title: 'Goals shaped to the student',
    desc: 'Explain the student’s learning priorities so you can discuss a suitable focus for tuition sessions.'
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Practical support, shaped around the student"
          description="Discuss one-to-one home tuition, subject needs, preferred timings and local tutor availability with Narendar Home Tuitions."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <ScrollReveal
              key={feature.title}
              delay={(i % 4) * 80}
              className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-brand/5"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <feature.icon className="size-6" />
              </span>
              <h3 className="mb-1.5 text-lg font-semibold text-brand">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
