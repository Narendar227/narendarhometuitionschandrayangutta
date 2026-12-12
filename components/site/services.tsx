import {
  BookOpenCheck,
  GraduationCap,
  Home,
  PencilRuler,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const SERVICES = [
  {
    icon: Home,
    title: 'Tuition at Home',
    desc: 'Arrange lessons in the familiar setting of home, with timing and subject needs discussed before a tutor is matched.',
  },
  {
    icon: UserRound,
    title: 'Private Subject Support',
    desc: 'Share the topics your student is working on so we can consider tutors with relevant subject experience.',
  },
  {
    icon: GraduationCap,
    title: 'One-to-One Learning',
    desc: 'Individual sessions give students room to ask questions and work through concepts at a comfortable pace.',
  },
  {
    icon: BookOpenCheck,
    title: 'Exam Preparation',
    desc: 'Plan revision around the student’s syllabus, upcoming assessments and areas where extra practice would help.',
  },
  {
    icon: PencilRuler,
    title: 'Homework & Concept Help',
    desc: 'Get support with classwork, assignments and building a clearer understanding of challenging topics.',
  },
  {
    icon: TrendingUp,
    title: 'Ongoing Academic Support',
    desc: 'Discuss learning priorities and preferred routines for steady, subject-by-subject support through the term.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How we can help"
          title="A practical plan for the student’s needs"
          description="From regular subject practice to focused exam revision, we begin with the student’s class, learning goals and preferred routine."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ScrollReveal
              key={service.title}
              delay={(i % 3) * 100}
              className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <span
                className="absolute right-5 top-5 font-serif text-5xl font-semibold text-secondary transition-colors group-hover:text-gold/20"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand/80 text-brand-foreground shadow-lg shadow-brand/20">
                <service.icon className="size-7" />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-brand">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
