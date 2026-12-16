import Logo from './Logo.jsx'
import { BUSINESS, NAV, whatsappLink } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal pt-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 md:grid-cols-3 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-paper/65">Automotive rubber and suspension components in Faisalabad, Pakistan.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="font-display text-xl font-bold uppercase">Navigate</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} className="text-paper/70 hover:text-signal">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xl font-bold uppercase">Contact</h2>
          <ul className="mt-4 space-y-2 text-paper/70">
            <li><a href={BUSINESS.phoneHref} className="hover:text-signal">Phone: {BUSINESS.phoneDisplay}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-signal">WhatsApp: {BUSINESS.whatsappDisplay}</a></li>
            <li><a href={BUSINESS.maps} target="_blank" rel="noopener noreferrer" className="hover:text-signal">{BUSINESS.address}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 text-sm text-paper/55 sm:flex-row sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>
            Designed &amp; Developed by{' '}
            <a href={BUSINESS.credit} target="_blank" rel="noopener noreferrer" className="font-semibold text-signal hover:underline">Techlance</a>
            {' '}— A brand of Nexora Technologies.
          </p>
        </div>
      </div>
    </footer>
  )
}
