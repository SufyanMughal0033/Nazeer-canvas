import { Phone, MessageCircle, MapPin, Clock, User, Navigation } from 'lucide-react'
import { BUSINESS, whatsappLink } from '../data/site.js'

const rows = [
  { icon: User, label: 'Owner', value: BUSINESS.owner },
  { icon: Phone, label: 'Phone', value: BUSINESS.phoneDisplay, href: BUSINESS.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp', value: BUSINESS.whatsappDisplay, href: whatsappLink(), external: true },
  { icon: MapPin, label: 'Address', value: BUSINESS.address },
  { icon: Clock, label: 'Business hours', value: BUSINESS.hours },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-graphite py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="section-title">Visit Or Contact Us</h2>
          <p className="mt-6 text-lg leading-relaxed text-paper/75">
            Tell us about your vehicle and the part you need. Message us on WhatsApp, call the shop, or come by.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={whatsappLink('Hello, I would like to make an inquiry.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <MessageCircle size={18} aria-hidden="true" /> Send a WhatsApp inquiry
            </a>
            <a href={BUSINESS.maps} target="_blank" rel="noopener noreferrer" className="btn btn-outline !border-volt !text-paper hover:!bg-volt">
              <Navigation size={18} aria-hidden="true" /> Get directions
            </a>
          </div>
        </div>

        <dl className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
          {rows.map(({ icon: Icon, label, value, href, external }) => (
            <div key={label} className="flex gap-5 py-5">
              <Icon size={24} className="mt-1 shrink-0 text-signal" aria-hidden="true" />
              <div>
                <dt className="text-sm text-paper/60">{label}</dt>
                <dd className="mt-1 text-lg font-medium">
                  {href ? (
                    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="hover:text-signal">{value}</a>
                  ) : value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
