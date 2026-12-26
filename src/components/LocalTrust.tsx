import { business } from '../content'

const places = [
  'Lakewood',
  'Tacoma',
  'University Place',
  'Steilacoom',
  'Pierce County',
]

export function LocalTrust() {
  return (
    <section id="area" className="bg-slate-storm text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center md:gap-16 md:px-8 md:py-24">
        <div>
          <h2 className="font-serif text-[1.9rem] leading-tight font-semibold tracking-tight md:text-[2.35rem]">
            Based in Lakewood, serving Pierce County
          </h2>
          <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-paper/90">
            Pritchett&apos;s Roofing Inc works from {business.street},{' '}
            {business.cityLine}. The company serves {business.serviceArea}.
          </p>
          <ul className="mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
            {places.map((place) => (
              <li key={place} className="text-[1.05rem]">
                {place}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-deep p-7 md:p-9">
          <p className="font-serif text-[3.4rem] leading-none font-semibold">
            {business.rating}
          </p>
          <p className="mt-4 text-[1.08rem] leading-relaxed text-paper/90">
            {business.rating} stars across {business.reviewCount} Google Maps
            reviews.
          </p>
        </div>
      </div>
    </section>
  )
}
