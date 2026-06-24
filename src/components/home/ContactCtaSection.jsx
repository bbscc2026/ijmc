import { Link } from 'react-router-dom'

export default function ContactCtaSection() {
  return (
    <section className="section-shell reveal scroll-reveal bg-[#1e3a5f] text-white">
      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Get In Touch</p>
          <h2 className="mt-2 font-heading text-4xl md:text-5xl">Trust Your Appearance to Us</h2>
          <p className="mt-4 text-slate-100">
            Choose the right procedure for you and request an appointment with our specialists.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link to="/contact" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1e3a5f]">
            Get Started
          </Link>
          <a href="tel:+971523335809" className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white">
            +971 52 333 5809
          </a>
        </div>
      </div>
    </section>
  )
}
