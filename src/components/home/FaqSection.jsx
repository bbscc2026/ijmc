export default function FaqSection({ faqs }) {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#f2f2f2]">
      <p className="text-sm uppercase tracking-[0.12em] text-slate-500">FAQ</p>
      <h2 className="mt-2 font-heading text-5xl leading-[0.95] text-slate-800">GOT ANY QUESTIONS?</h2>
      <div className="scroll-stagger mt-5 rounded-[0.85rem] bg-[#eff1f5] px-5 py-4 sm:px-8 sm:py-6">
        {faqs.map((item) => (
          <details
            key={item.question}
            className="stagger-item border-b border-slate-400/35 py-4 sm:py-5"
            open={item.question === faqs[0].question}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-2xl font-medium text-slate-800">
              <span>{item.question}</span>
              <span className="text-4xl font-light text-slate-600">→</span>
            </summary>
            <p className="mt-3 max-w-4xl text-lg leading-relaxed text-slate-700">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
