import { Link } from 'react-router-dom'

export default function HeroSection({ intro }) {
  return (
    <section className="reveal full-bleed relative -mt-[1px] overflow-hidden">
      <img
        src="/images/ijmc/hero-services.jpg"
        alt="IJMC services and dental care"
        className="hero-media h-[620px] w-full object-cover md:h-[740px]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(2,6,23,0.82),rgba(15,23,42,0.45)_58%,rgba(30,58,95,0.25))]" />
      <div className="absolute inset-0 flex items-end">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-copy w-full pb-10 pt-32 sm:max-w-4xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-200">{intro.eyebrow}</p>
            <h1 className="max-w-4xl font-heading text-[2.35rem] leading-[1.05] text-white md:text-6xl">{intro.title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-100 md:text-base">{intro.paragraphs[0]}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/specialists" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1e3a5f]">
                Book Now
              </Link>
              <Link to="/services" className="rounded-lg border border-white/45 px-5 py-3 text-sm font-semibold text-white">
                See the Difference
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
