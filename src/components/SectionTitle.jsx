export default function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5d634a]">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-[2.1rem] leading-tight text-[#20241d] md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-[1.05rem]">{text}</p>}
    </div>
  )
}
