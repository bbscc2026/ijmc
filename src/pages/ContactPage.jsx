import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'
import { contactInfo, socialLinks } from '../data/siteContent'

export default function ContactPage() {
  return (
    <main className="page-shell flat-shell">
      <section className="section-shell reveal overflow-hidden bg-[#f2f2f2]">
        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[0.85rem] bg-[#e8e9eb] p-6 lg:p-8">
            <SectionTitle
              eyebrow="Contact Us"
              title="Book Consultation"
              text="Trust your appearance to us and choose the right procedure for your goals."
            />
            <div className="grid gap-3 text-sm font-medium text-slate-700">
              <a href="tel:+971523335809" className="contact-card">Call: {contactInfo.phonePrimary}</a>
              <a href="tel:+97165370008" className="contact-card">Call: {contactInfo.phoneSecondary}</a>
              <a href="mailto:info@ijmc.ae" className="contact-card">Email: {contactInfo.email}</a>
              <p className="contact-card">{contactInfo.location}</p>
            </div>

            <a href={contactInfo.whatsappUrl} className="btn-primary mt-6 inline-flex">
              Request an Appointment
            </a>
          </div>

          <div className="rounded-[0.85rem] border border-slate-100 bg-white p-6">
            <HeroBanner
              image="/images/ijmc/hero-services.jpg"
              alt="IJMC clinic"
              eyebrow="Contact IJMC"
              title="Book Your Consultation Today"
              subtitle="Speak with our team and get personalized recommendations for your care goals."
              heightClass="h-64"
            />
            <h2 className="mt-6 font-heading text-3xl text-slate-900">Follow IJMC</h2>
            <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
              {socialLinks.map((social) => (
                <a key={social.name} href={social.href} className="chip-link" target="_blank" rel="noreferrer">
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
