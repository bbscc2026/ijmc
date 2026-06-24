export default function HeroBanner({
  image,
  alt,
  eyebrow,
  title,
  subtitle,
  heightClass = 'h-[300px] md:h-[420px]',
}) {
  return (
    <article className={`relative overflow-hidden rounded-[2rem] border border-white/80 ${heightClass}`}>
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(2,6,23,0.82),rgba(15,23,42,0.48)_58%,rgba(30,58,95,0.32))]" />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8">
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
            {eyebrow}
          </p>
        )}
        <h2 className="max-w-3xl font-heading text-3xl leading-tight text-white md:text-5xl">{title}</h2>
        {subtitle && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100 md:text-base">{subtitle}</p>}
      </div>
    </article>
  )
}
