import { Award, Wrench, Handshake, Clock } from 'lucide-react'
import { BENEFITS } from '../data/site.js'

const ICONS = { Award, Wrench, Handshake, Clock }

export default function WhyUs() {
  return (
    <section className="bg-signal py-20 text-charcoal lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="section-title">Why Choose Us</h2>
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => {
            const Icon = ICONS[b.icon]
            return (
              <li key={b.title} className="border-t-4 border-charcoal pt-5">
                <Icon size={30} strokeWidth={2.25} aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight">{b.title}</h3>
                <p className="mt-2 font-medium leading-relaxed text-charcoal/80">{b.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
