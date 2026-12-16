import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV, whatsappLink } from '../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const wa = whatsappLink('Hello, I would like to make an inquiry about your products.')

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-charcoal/95 backdrop-blur border-b border-white/10' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <Logo />
        <ul className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="text-[15px] font-medium text-paper/80 transition-colors hover:text-signal">{n.label}</a>
            </li>
          ))}
        </ul>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden lg:inline-flex !py-2.5">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
        </a>
        <button
          type="button"
          className="lg:hidden grid h-11 w-11 place-items-center rounded-sm border border-white/15"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden h-[calc(100vh-4rem)] overflow-y-auto bg-charcoal px-5 pb-10 pt-4"
          >
            <ul className="divide-y divide-white/10">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-display text-3xl font-bold uppercase tracking-wide">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 w-full">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
