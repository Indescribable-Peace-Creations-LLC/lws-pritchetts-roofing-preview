import { business } from '../content'

export function Hero() {
  return (
    <section className="shingle-field text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] md:items-end md:gap-16 md:px-8 md:py-20">
        <div>
          <h1 className="max-w-xl font-serif text-[2.15rem] leading-[1.15] font-semibold tracking-tight md:text-[3.15rem]">
            Roof replacement and repair for Lakewood homes
          </h1>
          <p className="mt-5 max-w-xl text-[1.125rem] leading-relaxed text-paper/90">
            Pritchett&apos;s Roofing Inc replaces and repairs roofs, inspects
            leaks, and handles storm maintenance for homes in Lakewood, Tacoma,
            University Place, Steilacoom, and Pierce County.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={business.phoneHref}
              className="inline-flex min-h-12 items-center justify-center bg-copper px-5 text-[1.05rem] font-semibold text-white no-underline hover:bg-copper-dark"
            >
              Call {business.phoneDisplay}
            </a>
            <a
              href="#estimate"
              className="inline-flex min-h-12 items-center justify-center border border-paper/50 px-5 text-[1.05rem] font-semibold text-paper no-underline hover:border-paper"
            >
              Request an inspection
            </a>
          </div>
        </div>
        <aside className="hidden bg-slate-deep/70 p-6 text-[1.02rem] leading-relaxed md:block">
          <p className="font-semibold">{business.street}</p>
          <p>{business.cityLine}</p>
          <p className="mt-4">
            <a className="text-paper underline-offset-4 hover:underline" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
          </p>
          <p>
            <a className="break-all text-paper underline-offset-4 hover:underline" href={business.emailHref}>
              {business.email}
            </a>
          </p>
        </aside>
      </div>
    </section>
  )
}
