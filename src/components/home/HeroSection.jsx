import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import useContent from '../../i18n/useContent'

export default function HeroSection() {
  const { t } = useLanguage()
  const { clinicReview, whatsappLink } = useContent()

  return (
    <section className="reveal full-bleed relative -mt-[1px] overflow-hidden">
      <img
        src="/images/ijmc/clinic-reception.webp"
        alt={t('about.gallery2')}
        className="hero-media h-[680px] w-full object-cover sm:h-[660px] md:h-[720px]"
      />
      <div className="absolute inset-0 rtl:-scale-x-100 bg-[linear-gradient(118deg,rgba(32,36,29,0.88),rgba(93,99,74,0.58)_56%,rgba(141,146,113,0.24))]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_96px)] opacity-20" />

      <div className="absolute inset-0 flex items-end md:items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-copy w-full pb-12 pt-32 sm:max-w-3xl md:pb-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#eef0e6]">{t('hero.eyebrow')}</p>
            <h1 className="max-w-3xl font-heading text-[2.35rem] leading-[1.08] text-white md:text-[4.2rem]">
              {t('hero.title')
                .split(' ')
                .map((word, index) => (
                  <span key={`${word}-${index}`} className="word-reveal" style={{ '--i': index }}>
                    <span>{word}</span>
                  </span>
                ))
                .reduce((acc, word, index) => (index ? [...acc, ' ', word] : [word]), [])}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/86">{t('hero.text')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink(t('msg.bookGeneral'))} target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#343827] shadow-[0_18px_38px_-28px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:bg-[#f1f3ea]">
                {t('cta.bookAppointment')}
              </a>
              <Link to="/services" className="rounded-full border border-white/45 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/16">
                {t('cta.exploreServices')}
              </Link>
            </div>
            <a href={clinicReview.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 py-2 text-sm text-white/80 transition hover:text-white">
              <span className="tracking-[0.12em] text-[#e9d9a6]">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span>
                {t('hero.rating', { score: clinicReview.score, count: clinicReview.count })}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
