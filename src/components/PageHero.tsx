type PageHeroProps = {
  title: string
  subtitle?: string
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-sky-50 border-b border-sky-100 py-10 md:py-14">
      <div className="layout text-center">
        <h1 className="h1 text-sky-950">{title}</h1>
        {subtitle && (
          <p className="mt-3 text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
