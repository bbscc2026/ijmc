export default function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="eyebrow-pill">{eyebrow}</p>}
      <h2 className="section-heading mt-5">{title}</h2>
      {text && <p className="section-lead mt-4">{text}</p>}
    </div>
  )
}
