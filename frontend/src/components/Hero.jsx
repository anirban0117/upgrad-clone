export default function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Learn today, lead tomorrow
          </h1>
          <p className="mt-4 text-lg text-gray-600">Industry‑ready programs in Data Science, AI/ML, Cloud, Management and more — built for working professionals.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#" className="px-5 py-3 rounded-full bg-brand text-white shadow-soft hover:bg-brand-dark">Browse Programs</a>
            <a href="#" className="px-5 py-3 rounded-full border hover:bg-gray-50">Talk to an Advisor</a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-video w-full rounded-2xl bg-gradient-to-br from-brand/20 to-purple-500/20 border"></div>
          <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-3xl bg-brand/10 blur-2xl"/>
        </div>
      </div>
    </section>
  )
}
