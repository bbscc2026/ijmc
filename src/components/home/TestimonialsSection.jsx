import SectionTitle from '../SectionTitle'

export default function TestimonialsSection({ testimonials }) {
  return (
    <section className="section-shell reveal scroll-reveal">
      <SectionTitle
        eyebrow="Client Feedback"
        title="Voices of Trust and Care"
        text="Real feedback from patients who trusted us for smile, skin, and wellness care."
      />
      <div className="scroll-stagger grid gap-4 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="stagger-item rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <p className="mb-3 text-[#1e3a5f]">★★★★★</p>
            <p className="text-sm leading-relaxed text-slate-700">{item.text}</p>
            <p className="mt-4 text-sm font-bold text-slate-900">{item.name}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
