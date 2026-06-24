import SectionTitle from '../SectionTitle'

export default function TestimonialsSection({ testimonials }) {
  return (
    <section className="section-shell reveal scroll-reveal bg-[#fcf9f3]">
      <SectionTitle
        eyebrow="Client Feedback"
        title="Voices of Trust and Care"
        text="Real feedback from patients who trusted us for smile, skin, and wellness care."
      />
      <div className="scroll-stagger grid gap-4 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="stagger-item rounded-[1.4rem] border border-[#e6dacb] bg-white p-5 shadow-[0_14px_34px_-30px_rgba(45,34,22,0.35)]">
            <p className="mb-3 text-[#8a6b4c]">★★★★★</p>
            <p className="text-sm leading-relaxed text-slate-700">{item.text}</p>
            <p className="mt-4 text-sm font-bold text-slate-900">{item.name}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
