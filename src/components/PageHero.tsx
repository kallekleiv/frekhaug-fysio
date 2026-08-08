type PageHeroProps = {
  title: string
  subtitle?: string
  image?: string
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative bg-sky-50 border-b border-sky-100 py-20 overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="w-full h-full object-cover opacity-10" />
        </div>
      )}
      <div className="layout relative text-center">
        <h1 className="h1 text-sky-900">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-xl text-sky-700 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
