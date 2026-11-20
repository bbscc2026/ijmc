import SectionTitle from '../SectionTitle'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

export default function TestimonialsSection() {
  const { t } = useLanguage()
  const { testimonials, clinicReview } = useContent()

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#F7F3ED]">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle eyebrow={t('reviews.eyebrow')} title={t('reviews.title')} text={t('reviews.text')} />
        <div className="mb-8 flex flex-col gap-4 border border-[#E2DBD0] bg-white p-5 sm:flex-row sm:items-center lg:max-w-md">
          <div className="flex items-center gap-4">
            <p className="font-heading text-5xl leading-none text-[#241F1B]">{clinicReview.score}</p>
            <div>
              <p className="tracking-[0.12em] text-[#5E6349]" aria-label={t('reviews.stars')}>&#9733;&#9733;&#9733;&#9733;&#9733;</p>
              <p className="mt-1 text-sm text-[#4D4742]">{t('reviews.basedOn', { count: clinicReview.count })}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:ms-auto sm:flex-col">
            <a href={clinicReview.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center brand-label text-[#5E6349] transition hover:text-[#241F1B]">
              {t('cta.readReviews')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
            </a>
            <a href={clinicReview.writeLink} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center brand-label text-[#5E6349] transition hover:text-[#241F1B]">
              {t('cta.writeReview')} <span className="dir-arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
      <div className="scroll-stagger no-scrollbar -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="stagger-item flex h-full w-[85%] shrink-0 snap-start flex-col md:w-auto border border-[#E2DBD0] bg-white p-6 sm:p-7">
            <p className="tracking-[0.12em] text-[#5E6349]" aria-label={t('reviews.stars')}>&#9733;&#9733;&#9733;&#9733;&#9733;</p>
            <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-[#4D4742]">&ldquo;{item.text}&rdquo;</p>
            <div className="mt-6 flex items-center gap-3 border-t border-[#E2DBD0] pt-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EFE9DF] text-sm font-bold text-[#5E6349]">
                {item.name.charAt(0)}
              </span>
              <p className="text-sm font-bold text-[#241F1B]">{item.name}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
