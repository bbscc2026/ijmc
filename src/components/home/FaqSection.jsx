export default function FaqSection({ faqs }) {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <p className="text-sm uppercase tracking-[0.12em] text-[#5d634a]">FAQ</p>
      <h2 className="mt-2 font-heading text-5xl leading-[0.95] text-[#20241d]">GOT ANY QUESTIONS?</h2>
      <div className="surface-panel scroll-stagger mt-5 rounded-[0.85rem] px-5 py-4 sm:px-8 sm:py-6">
        {faqs.map((item) => (
          <details
            key={item.question}
            className="stagger-item border-b border-[#d8ddcd] py-4 sm:py-5"
            open={item.question === faqs[0].question}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-2xl font-medium text-[#20241d]">
              <span>{item.question}</span>
              <span className="text-4xl font-light text-[#8d9271]">&rarr;</span>
            </summary>
            <p className="mt-3 max-w-4xl text-lg leading-relaxed text-slate-700">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
