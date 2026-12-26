import { business } from '../content'

export function Footer() {
  return (
    <footer className="bg-slate-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:px-8">
        <div>
          <p className="font-serif text-[1.2rem] font-semibold">{business.name}</p>
          <p className="mt-3 text-paper/85">
            {business.street}
            <br />
            {business.cityLine}
          </p>
          <p className="mt-3">
            <a className="text-paper underline-offset-4 hover:underline" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
          </p>
          <p>
            <a className="break-all text-paper underline-offset-4 hover:underline" href={business.emailHref}>
              {business.email}
            </a>
          </p>
        </div>
        <p className="max-w-sm text-[0.98rem] leading-relaxed text-paper/75 md:justify-self-end">
          This is a working website preview prepared for Pritchett&apos;s Roofing
          Inc.
        </p>
      </div>
    </footer>
  )
}
