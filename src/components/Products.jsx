import { MessageCircle } from 'lucide-react'
import Photo from './Photo.jsx'
import { PRODUCTS, whatsappLink } from '../data/site.js'

export default function Products() {
  return (
    <section id="products" className="bg-charcoal py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="section-title">Products &amp; Categories</h2>
          <p className="mt-5 text-lg text-paper/75">
            Five categories of automotive rubber and suspension components. Message us with your vehicle details and we will help you find what you need.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.title}
              className={`group flex flex-col overflow-hidden border border-white/10 bg-graphite transition-colors hover:border-signal ${i > 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
            >
              <div className="aspect-[16/10] overflow-hidden bg-charcoal">
                <Photo
                  src={p.img}
                  alt={`${p.title} display at Nazeer Canvas & Rubber Parts`}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: p.pos, transform: `scale(${p.zoom})`, transformOrigin: p.pos }}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-3xl font-bold uppercase">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-paper/75">{p.text}</p>
                <a
                  href={whatsappLink(`Hello, I would like to inquire about ${p.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-6 w-full sm:w-auto sm:self-start"
                >
                  <MessageCircle size={18} aria-hidden="true" /> Inquire on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
