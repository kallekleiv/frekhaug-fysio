import { faq } from '../content/faq'

export default function BeforeYouCome() {
  const items = faq.filter((item) => item.answer.trim() !== '')
  if (items.length === 0) return null

  return (
    <section className="py-14 md:py-20 bg-sky-50/60">
      <div className="layout-narrow reveal">
        <h2 className="h2">Før du kommer</h2>
        <div className="mt-8 divide-y divide-sky-100 border-y border-sky-100">
          {items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-sky-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5 flex-shrink-0 text-sky-700 transition-transform duration-200 group-open:rotate-180"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="body pb-5">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
