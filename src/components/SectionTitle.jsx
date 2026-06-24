export default function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1e3a5f]">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-4xl leading-tight text-slate-900 md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">{text}</p>}
    </div>
  )
}
