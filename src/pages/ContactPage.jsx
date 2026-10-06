import { useState } from 'react'
import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import usePageTitle from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/LanguageContext'
import useContent from '../i18n/useContent'

const fieldClass =
  'w-full rounded-[0.65rem] border border-[#d8ddcd] bg-white px-4 py-3 text-[0.95rem] text-[#20241d] transition placeholder:text-slate-400 focus:border-[#8d9271] focus:outline-none focus:ring-4 focus:ring-[#8d9271]/15'

export default function ContactPage() {
  const { t } = useLanguage()
  const { contactInfo, socialLinks, departments, workingHours, whatsappLink, telLink } = useContent()
  usePageTitle(t('page.contact'))
  const [form, setForm] = useState({ name: '', phone: '', department: '', message: '' })

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))

  const buildMessage = () =>
    [
      t('contactPage.requestIntro'),
      `${t('contactPage.name')}: ${form.name}`,
      `${t('contactPage.phone')}: ${form.phone}`,
      form.department && `${t('contactPage.department')}: ${form.department}`,
      form.message && `${t('contactPage.message')}: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')

  // Requests go out through WhatsApp (default submit) or the visitor's email app.
  const handleSubmit = (event) => {
    event.preventDefault()
    const channel = event.nativeEvent.submitter?.value
    if (channel === 'email') {
      const subject = encodeURIComponent(`${t('contactPage.emailSubject')} – ${form.name}`)
      window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${encodeURIComponent(buildMessage())}`
      return
    }
    window.open(whatsappLink(buildMessage()), '_blank', 'noopener')
  }

  const cards = [
    {
      label: t('cta.callUs'),
      content: (
        <>
          <a href={telLink(contactInfo.phonePrimary)} dir="ltr" className="block w-fit py-1 hover:text-[#5d634a]">{contactInfo.phonePrimary}</a>
          <a href={telLink(contactInfo.phoneSecondary)} dir="ltr" className="block w-fit py-1 hover:text-[#5d634a]">{contactInfo.phoneSecondary}</a>
        </>
      ),
    },
    {
      label: t('cta.email'),
      content: <a href={`mailto:${contactInfo.email}`} className="inline-block py-1.5 hover:text-[#5d634a]">{contactInfo.email}</a>,
    },
    {
      label: t('cta.visitUs'),
      wide: true,
      content: (
        <>
          <span className="block">{contactInfo.location}</span>
          <a href={contactInfo.mapUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">
            {t('cta.getDirections')} <span className="dir-arrow ms-2" aria-hidden="true">&rarr;</span>
          </a>
        </>
      ),
    },
    {
      label: t('footer.hours'),
      wide: true,
      content: workingHours.map((item) => (
        <span key={item.day} className="block">
          <span className="text-slate-500">{item.day}:</span> {item.time}
        </span>
      )),
    },
  ]

  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-transparent">
        <HeroBanner
          image="/images/ijmc/clinic-exterior.webp"
          breadcrumbs={[{ label: t('nav.contact') }]}
          eyebrow={t('contactPage.eyebrow')}
          title={t('contactPage.title')}
          subtitle={t('contactPage.subtitle')}
          heightClass="h-[300px] md:h-[400px]"
        />
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {cards.map((card) => (
            <article key={card.label} className={`surface-panel rounded-[0.85rem] p-4 sm:p-6 ${card.wide ? 'col-span-2 sm:col-span-1' : ''}`}>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">{card.label}</p>
              <div className="mt-2 break-words text-[0.95rem] leading-relaxed text-[#20241d] sm:mt-3 sm:text-[0.98rem]">{card.content}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell reveal overflow-hidden bg-transparent">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <form onSubmit={handleSubmit} className="surface-panel rounded-[0.85rem] p-6 sm:p-8 lg:p-10">
            <SectionTitle eyebrow={t('contactPage.formEyebrow')} title={t('contactPage.formTitle')} text={t('contactPage.formText')} />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#20241d]">{t('contactPage.name')}</span>
                <input required className={fieldClass} value={form.name} onChange={update('name')} autoComplete="name" placeholder={t('contactPage.namePlaceholder')} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#20241d]">{t('contactPage.phone')}</span>
                <input required type="tel" dir="ltr" className={`${fieldClass} text-start`} value={form.phone} onChange={update('phone')} autoComplete="tel" placeholder="+971" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-semibold text-[#20241d]">{t('contactPage.department')}</span>
                <select className={fieldClass} value={form.department} onChange={update('department')}>
                  <option value="">{t('contactPage.departmentPlaceholder')}</option>
                  {departments.map((department) => (
                    <option key={department.slug}>{department.name}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-semibold text-[#20241d]">{t('contactPage.message')}</span>
                <textarea rows={4} className={`${fieldClass} resize-y`} value={form.message} onChange={update('message')} placeholder={t('contactPage.messagePlaceholder')} />
              </label>
            </div>
            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <button type="submit" value="whatsapp" className="btn-primary inline-flex justify-center">
                {t('contactPage.sendWhatsApp')}
              </button>
              <button type="submit" value="email" className="btn-secondary inline-flex justify-center">
                {t('contactPage.sendEmail')}
              </button>
            </div>
          </form>

          <div className="grid gap-4">
            <div className="surface-panel min-h-[320px] overflow-hidden rounded-[0.85rem]">
              <iframe
                title={t('contactPage.mapTitle')}
                src={`https://www.google.com/maps?q=${encodeURIComponent('IJ Medical Center, Muwaileh, Sharjah')}&output=embed`}
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <article className="brand-panel rounded-[0.85rem] p-6 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">{t('footer.follow')}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/30 bg-white/10 px-4 py-2 transition hover:bg-white hover:text-[#5d634a]"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
              <a
                href={whatsappLink(t('msg.bookGeneral'))}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#5d634a] transition hover:bg-[#f1f3ea]"
              >
                {t('cta.chatWhatsApp')}
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
