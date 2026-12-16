
import { BRANDS } from '../data/site.js'

export default function Brands() {
  return (
    <section id="brands" className="bg-graphite py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="section-title">
          Vehicles We Cater To
        </h2>

        <p className="mt-4 max-w-2xl text-paper/60">
          From everyday vehicles to premium luxury cars,
          we cater to a wide range of automotive applications.
        </p>

        <div className="mt-12 space-y-10">
          {BRANDS.map((group) => (
            <div key={group.category}>
              <h3 className="mb-5 border-l-4 border-yellow pl-4 font-display text-xl font-bold uppercase tracking-wide text-white">
                {group.category}
              </h3>

              <div className="grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3 lg:grid-cols-4">
                {group.vehicles.map((vehicle) => (
                  <div
                    key={vehicle}
                    className="flex min-h-20 items-center justify-center border-b border-r border-white/10 px-3 text-center text-sm font-semibold text-paper transition-colors hover:bg-charcoal hover:text-yellow sm:text-base"
                  >
                    {vehicle}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-paper/60">
          Vehicle names are displayed for compatibility reference.
          We are an independent automotive business and are not
          affiliated with any vehicle manufacturer.
          Please contact us to confirm product availability.
        </p>
      </div>
    </section>
  )
}
