import { business } from '../content'

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-paper p-3 md:hidden">
      <div className="flex gap-2">
        <a
          href={business.phoneHref}
          className="inline-flex min-h-12 flex-1 items-center justify-center bg-copper px-3 text-center text-[1rem] font-semibold text-white no-underline"
        >
          Call {business.phoneDisplay}
        </a>
        <a
          href="#estimate"
          className="inline-flex min-h-12 flex-1 items-center justify-center bg-slate-storm px-3 text-center text-[1rem] font-semibold text-paper no-underline"
        >
          Inspection
        </a>
      </div>
    </div>
  )
}
