import { useId, useRef, useState, type FormEvent } from 'react'
import { business, services } from '../content'

type FormStatus = 'idle' | 'submitted'

export function EstimateForm() {
  const headingId = useId()
  const confirmationRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<FormStatus>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      const firstInvalid = form.querySelector<HTMLElement>(':invalid')
      firstInvalid?.focus()
      return
    }
    setStatus('submitted')
    requestAnimationFrame(() => {
      const confirmation = confirmationRef.current
      if (!confirmation) return
      confirmation.focus()
      const headerOffset = window.innerWidth < 768 ? 140 : 96
      const top =
        confirmation.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
    })
  }

  return (
    <section id="estimate" className="bg-paper-warm">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16 md:px-8 md:py-24">
        <div>
          <h2
            id={headingId}
            className="font-serif text-[1.9rem] leading-tight font-semibold tracking-tight md:text-[2.35rem]"
          >
            Request a roof inspection
          </h2>
          <p className="mt-5 text-[1.08rem] leading-relaxed text-muted">
            Use this preview form to outline the work. To reach the company
            directly, call {business.phoneDisplay} or email {business.email}.
          </p>
          <p className="mt-6 text-muted">
            {business.street}
            <br />
            {business.cityLine}
          </p>
        </div>

        {status === 'submitted' ? (
          <div
            ref={confirmationRef}
            tabIndex={-1}
            className="scroll-mt-36 bg-paper p-6 md:scroll-mt-24 md:p-8"
            role="status"
          >
            <h3 className="font-serif text-[1.45rem] font-semibold">
              Preview request recorded on this page
            </h3>
            <p className="mt-3 text-muted">
              This preview does not send the request. Call{' '}
              <a href={business.phoneHref}>{business.phoneDisplay}</a> or email{' '}
              <a href={business.emailHref}>{business.email}</a> to reach
              Pritchett&apos;s Roofing Inc.
            </p>
            <button
              type="button"
              className="mt-6 inline-flex min-h-12 items-center bg-slate-storm px-5 font-semibold text-paper"
              onClick={() => setStatus('idle')}
            >
              Start another preview request
            </button>
          </div>
        ) : (
          <form
            className="bg-paper p-6 md:p-8"
            aria-labelledby={headingId}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid gap-5">
              <div>
                <label htmlFor="full-name" className="mb-1.5 block font-semibold">
                  Full name
                </label>
                <input
                  id="full-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="min-h-12 w-full border border-slate-mid/30 bg-white px-3 text-[1rem] text-ink"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block font-semibold">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    className="min-h-12 w-full border border-slate-mid/30 bg-white px-3 text-[1rem] text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-semibold">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    required
                    className="min-h-12 w-full border border-slate-mid/30 bg-white px-3 text-[1rem] text-ink"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="address" className="mb-1.5 block font-semibold">
                  Home address
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  required
                  className="min-h-12 w-full border border-slate-mid/30 bg-white px-3 text-[1rem] text-ink"
                />
              </div>
              <fieldset>
                <legend className="mb-2 font-semibold">What do you need?</legend>
                <div className="grid gap-2">
                  {services.map((service, index) => (
                    <label
                      key={service.title}
                      className="flex min-h-12 items-center gap-3"
                    >
                      <input
                        type="radio"
                        name="service"
                        value={service.title}
                        required={index === 0}
                        className="size-5 accent-copper"
                      />
                      {service.title}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="notes" className="mb-1.5 block font-semibold">
                  Notes about the roof
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  className="w-full border border-slate-mid/30 bg-white px-3 py-3 text-[1rem] text-ink"
                />
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
              <button
                type="submit"
                className="inline-flex min-h-12 shrink-0 items-center justify-center bg-copper px-5 font-semibold text-white hover:bg-copper-dark"
              >
                Preview Request
              </button>
              <p className="text-[0.98rem] leading-relaxed text-muted">
                This form is a client-side preview. Call {business.phoneDisplay}{' '}
                or email {business.email} directly.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
