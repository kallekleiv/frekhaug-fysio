import type { ReactNode } from 'react'
import Figure from './Figure'

// Green band at the top of the subpages.
export default function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-brand-deep text-white">
      <Figure className="figure-in absolute -right-6 -top-10 h-[150%] text-white/[0.06] sm:right-[8%]" />
      <div className="layout relative py-12 sm:py-16">
        <h1>{title}</h1>
        {children && <p className="mt-4 max-w-4xl text-brand-light">{children}</p>}
      </div>
    </div>
  )
}
