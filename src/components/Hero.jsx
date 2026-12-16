import { motion } from 'framer-motion'
import { ArrowDown, MessageCircle } from 'lucide-react'
import Photo from './Photo.jsx'
import { IMAGES, whatsappLink } from '../data/site.js'

const rise = (i) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.12 * i, ease: 'easeOut' },
})

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-charcoal pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <motion.p {...rise(0)} className="mb-5 inline-block border-l-4 border-signal pl-3 text-lg font-medium text-paper/80">
            Quality Rubber Components. Reliable Mechanical Solutions.
          </motion.p>
          <motion.h1 {...rise(1)} className="font-display text-[3.4rem] font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-[6.5rem]">
            Premium Automotive Rubber &amp; Suspension Solutions
          </motion.h1>
          <motion.p {...rise(2)} className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
            Explore automotive rubber and suspension components backed by 10 years of industry experience.
          </motion.p>
          <motion.div {...rise(3)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#products" className="btn btn-primary"><ArrowDown size={18} aria-hidden="true" /> Explore Our Products</a>
            <a href={whatsappLink('Hello, I would like to make an inquiry about your products.')} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <MessageCircle size={18} aria-hidden="true" /> Contact Us on WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(2)} className="relative lg:col-span-5">
          <div className="absolute -bottom-4 -right-4 h-full w-full border-2 border-signal" aria-hidden="true" />
          <Photo
            src={IMAGES.inventory}
            alt="Shelves of automotive rubber and suspension parts inside Nazeer Canvas & Rubber Parts"
            eager
            className="relative aspect-[4/5] w-full object-cover"
          />
          <div className="absolute -left-3 bottom-8 bg-signal px-4 py-3 text-charcoal shadow-lg">
            <p className="font-display text-3xl font-extrabold leading-none">10 years</p>
            <p className="text-sm font-semibold">of industry experience</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
