import Photo from './Photo.jsx'
import { IMAGES } from '../data/site.js'

export default function About() {
  return (
    <section id="about" className="bg-graphite py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <figure>
            <Photo src={IMAGES.owner} alt="Portrait of Muaz Akber, owner of Nazeer Canvas & Rubber Parts" className="aspect-[4/5] w-full object-cover object-top" />
            <figcaption className="border-l-4 border-signal bg-charcoal px-4 py-3">
              <span className="block font-display text-2xl font-bold uppercase">Muaz Akber</span>
              <span className="text-sm text-paper/70">Owner, Nazeer Canvas &amp; Rubber Parts</span>
            </figcaption>
          </figure>
        </div>
        <div className="lg:col-span-7 lg:pl-8">
          <h2 className="section-title">Experience You Can Trust</h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/80">
            Nazeer Canvas &amp; Rubber Parts, owned by Muaz Akber, specializes in automotive rubber components and suspension-related products. With 10 years of experience, we are committed to providing quality products and reliable customer service.
          </p>
        </div>
      </div>
    </section>
  )
}
