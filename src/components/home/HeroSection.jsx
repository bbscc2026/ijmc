import { Link } from 'react-router-dom'

export default function HeroSection({ intro }) {
  return (
    <section className="reveal full-bleed relative -mt-[1px] overflow-hidden">
      <img
        src="/images/ijmc/hero-services.jpg"
        alt="IJMC services and dental care"
        className="hero-media h-[560px] w-full object-cover sm:h-[640px] md:h-[780px]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(118deg,rgba(8,12,20,0.84),rgba(18,26,38,0.52)_56%,rgba(32,24,16,0.24))]" />
      <div className="absolute inset-0 flex items-end md:items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-copy w-full pb-12 pt-32 sm:max-w-3xl md:pb-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#efe5d8]">{intro.eyebrow}</p>
            <h1 className="max-w-3xl font-heading text-[2.35rem] leading-[1.02] text-white md:text-[5.3rem]">
              {intro.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-100">{intro.paragraphs[0]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/specialists" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1f2a3a]">
                Book Now
              </Link>
              <Link to="/services" className="rounded-full border border-white/45 px-6 py-3 text-sm font-semibold text-white">
                See the Difference
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
