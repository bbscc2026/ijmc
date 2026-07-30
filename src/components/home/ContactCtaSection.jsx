import { Link } from 'react-router-dom'

export default function ContactCtaSection() {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#eef0e6]">
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
          <p className="inline-flex rounded-full border border-[#d8ddcd] bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">
            Get In Touch
          </p>
          <h2 className="mt-5 font-heading text-3xl leading-[1.08] text-[#20241d] sm:text-4xl md:text-5xl">
            Trust Your Appearance to Us
          </h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-slate-600">
            Choose the right procedure for you and request an appointment with our specialists.
          </p>
        </div>

        <div className="brand-panel group relative overflow-hidden rounded-[0.85rem] p-6 text-white sm:p-8 lg:p-10">
          <img
            src="/images/ijmc/ai-reception-lounge.png"
            alt="Clinic reception area"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(124deg,rgba(32,36,29,0.87),rgba(93,99,74,0.64)_56%,rgba(141,146,113,0.2))] transition-colors group-hover:bg-[linear-gradient(124deg,rgba(32,36,29,0.78),rgba(93,99,74,0.48)_58%,rgba(141,146,113,0.17))]" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_90px)] opacity-20" />
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.13em] text-white/70">Quick Actions</p>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-white/84">
              Book your appointment, call our care team, or visit the contact page for full clinic details.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex w-full justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#343827] transition hover:-translate-y-0.5 hover:bg-[#f1f3ea] sm:w-auto">
                Get Started
              </Link>
              <a href="tel:+971523335809" className="inline-flex w-full justify-center rounded-full border border-white/40 bg-white/8 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/14 sm:w-auto">
                +971 52 333 5809
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
