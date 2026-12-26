import { business } from '../content'

const navItems = [
  { href: '#services', label: 'Services' },
  { href: '#area', label: 'Service area' },
  { href: '#estimate', label: 'Inspection' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-3 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#main"
            className="font-serif text-[1.15rem] font-semibold tracking-tight text-ink no-underline"
          >
            {business.name}
          </a>
          <a
            href={business.phoneHref}
            className="inline-flex min-h-11 items-center bg-copper px-3 text-[16px] font-semibold text-white no-underline hover:bg-copper-dark md:hidden"
          >
            Call
          </a>
          <div className="hidden items-center gap-6 md:flex">
            <nav aria-label="Page">
              <ul className="flex items-center gap-6">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-[16px] text-ink no-underline hover:text-copper-dark"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href={business.phoneHref}
              className="inline-flex min-h-11 items-center bg-copper px-4 text-[16px] font-semibold text-white no-underline hover:bg-copper-dark"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
        <nav aria-label="Page" className="mt-1 md:hidden">
          <ul className="flex items-center gap-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-[16px] text-ink no-underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
