import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react'
import Photo from './Photo.jsx'
import { GALLERY } from '../data/site.js'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const lastTrigger = useRef(null)
  const closeRef = useRef(null)

  const close = useCallback(() => {
    setActive(null)
    lastTrigger.current?.focus()
  }, [])
  const step = useCallback((d) => setActive((i) => (i === null ? i : (i + d + GALLERY.length) % GALLERY.length)), [])

  useEffect(() => {
    if (active === null) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [active, close, step])

  const current = active !== null ? GALLERY[active] : null

  return (
    <section id="gallery" className="bg-charcoal py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="section-title">Shop Gallery</h2>
        <p className="mt-5 max-w-2xl text-lg text-paper/75">Photographs from the shop on West Canal Road, Faisalabad.</p>

        <ul className="mt-12 grid auto-rows-[16rem] gap-4 md:grid-cols-4 md:auto-rows-[15rem]">
          {GALLERY.map((g, i) => (
            <li key={g.src} className={g.span}>
              <button
                type="button"
                onClick={(e) => { lastTrigger.current = e.currentTarget; setActive(i) }}
                className="group relative block h-full w-full overflow-hidden bg-graphite text-left"
                aria-label={`Enlarge photo: ${g.caption}`}
              >
                <Photo src={g.src} alt={g.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-charcoal/90 to-transparent px-4 pb-3 pt-10">
                  <span className="text-sm font-medium">{g.caption}</span>
                  <Expand size={18} className="shrink-0 text-signal" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col bg-charcoal/95 p-4 sm:p-8"
            onClick={close}
          >
            <div className="flex justify-end">
              <button ref={closeRef} type="button" onClick={close} aria-label="Close image viewer" className="grid h-11 w-11 place-items-center border border-white/20 hover:border-signal hover:text-signal">
                <X size={22} />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-0 z-10 grid h-12 w-12 place-items-center bg-charcoal/70 hover:text-signal">
                <ChevronLeft size={28} />
              </button>
              <Photo src={current.src} alt={current.alt} eager className="max-h-full max-w-full object-contain" />
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-0 z-10 grid h-12 w-12 place-items-center bg-charcoal/70 hover:text-signal">
                <ChevronRight size={28} />
              </button>
            </div>
            <p className="pt-4 text-center text-paper/80">{current.caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
