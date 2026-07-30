export default function HeroBanner({
  image,
  alt,
  eyebrow,
  title,
  subtitle,
  heightClass = 'h-[300px] md:h-[420px]',
}) {
  return (
    <article className={`group relative overflow-hidden rounded-[0.85rem] shadow-[0_24px_70px_-46px_rgba(32,36,29,0.55)] ${heightClass}`}>
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(32,36,29,0.84),rgba(93,99,74,0.56)_58%,rgba(141,146,113,0.24))]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_90px)] opacity-20" />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8">
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#eef0e6]">
            {eyebrow}
          </p>
        )}
        <h2 className="max-w-3xl font-heading text-3xl leading-tight text-white md:text-5xl">{title}</h2>
        {subtitle && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100 md:text-base">{subtitle}</p>}
      </div>
    </article>
  )
}
