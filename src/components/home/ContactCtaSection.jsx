import { Link } from 'react-router-dom'

export default function ContactCtaSection() {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#e8e9eb]">
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[0.85rem] bg-white p-6 sm:p-8 lg:p-10">
          <p className="inline-flex rounded-full border border-[#d2d2d2] px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-600">
            Get In Touch
          </p>
          <h2 className="mt-5 font-heading text-3xl leading-[1.08] text-slate-800 sm:text-4xl md:text-5xl">
            Trust Your Appearance to Us
          </h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-slate-600">
            Choose the right procedure for you and request an appointment with our specialists.
          </p>
        </div>

        <div className="rounded-[0.85rem] bg-[#37465c] p-6 text-white sm:p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.13em] text-slate-300">Quick Actions</p>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-slate-100">
            Book your appointment, call our care team, or visit the contact page for full clinic details.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex w-full justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1f2a3a] sm:w-auto">
              Get Started
            </Link>
            <a href="tel:+971523335809" className="inline-flex w-full justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white sm:w-auto">
              +971 52 333 5809
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
