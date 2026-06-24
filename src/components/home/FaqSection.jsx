import SectionTitle from '../SectionTitle'

export default function FaqSection({ faqs }) {
  return (
    <section className="section-shell reveal scroll-reveal">
      <SectionTitle
        eyebrow="Frequently Asked Questions"
        title="Questions We Get Often"
      />
      <div className="scroll-stagger grid gap-3 md:grid-cols-2">
        {faqs.map((item) => (
          <details key={item.question} className="faq-card stagger-item" open={item.question === faqs[0].question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
