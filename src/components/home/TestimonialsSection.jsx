import SectionTitle from '../SectionTitle'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

export default function TestimonialsSection() {
  const { t } = useLanguage()
  const { testimonials, clinicReview } = useContent()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#eef0e6]">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle eyebrow={t('reviews.eyebrow')} title={t('reviews.title')} text={t('reviews.text')} />
        <div className="mb-8 flex flex-col gap-4 rounded-[0.85rem] border border-[#d8ddcd] bg-white p-5 sm:flex-row sm:items-center lg:max-w-md">
          <div className="flex items-center gap-4">
            <p className="font-heading text-5xl leading-none text-[#20241d]">{clinicReview.score}</p>
            <div>
              <p className="tracking-[0.12em] text-[#b89b4a]" aria-label={t('reviews.stars')}>&#9733;&#9733;&#9733;&#9733;&#9733;</p>
              <p className="mt-1 text-sm text-slate-600">{t('reviews.basedOn', { count: clinicReview.count })}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:ms-auto sm:flex-col">
            <a href={clinicReview.link} target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d634a] transition hover:text-[#20241d]">
              {t('cta.readReviews')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
            </a>
            <a href={clinicReview.writeLink} target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d634a] transition hover:text-[#20241d]">
              {t('cta.writeReview')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
      <div className="scroll-stagger no-scrollbar -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="stagger-item flex h-full w-[85%] shrink-0 snap-start flex-col md:w-auto rounded-[0.85rem] border border-[#d8ddcd] bg-white p-6 shadow-[0_14px_34px_-30px_rgba(32,36,29,0.35)] sm:p-7">
            <p className="tracking-[0.12em] text-[#b89b4a]" aria-label={t('reviews.stars')}>&#9733;&#9733;&#9733;&#9733;&#9733;</p>
            <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-slate-700">&ldquo;{item.text}&rdquo;</p>
            <div className="mt-6 flex items-center gap-3 border-t border-[#dfe3d4] pt-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f3ea] text-sm font-bold text-[#5d634a]">
                {item.name.charAt(0)}
              </span>
              <p className="text-sm font-bold text-slate-900">{item.name}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
