import { services } from '../content'

export function Services() {
  const [inspection, ...otherServices] = services

  return (
    <section id="services" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-8 md:py-24">
        <div>
          <h2 className="font-serif text-[1.9rem] leading-tight font-semibold tracking-tight md:text-[2.35rem]">
            Roofing services and leak inspection
          </h2>
          <p className="mt-5 text-[1.08rem] leading-relaxed text-muted">
            Pacific Northwest rain finds weak spots in a roof. Pritchett&apos;s
            Roofing Inc handles inspection, repair, replacement, and storm
            maintenance for local homes.
          </p>
          <div className="mt-10 bg-paper-warm p-6 md:p-8">
            <h3 className="font-serif text-[1.45rem] font-semibold">
              {inspection.title}
            </h3>
            <p className="mt-3 text-muted">{inspection.body}</p>
          </div>
        </div>
        <div className="flex flex-col gap-8 md:pt-16">
          {otherServices.map((service) => (
            <article key={service.title} className="max-w-xl">
              <h3 className="font-serif text-[1.35rem] font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 text-muted">{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
