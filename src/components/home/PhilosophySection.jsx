const philosophyItems = [
  {
    title: 'High Standard of Surgery',
    text: 'Our surgeons are fellows of the most rigorous and academically recognized accreditation body.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 14C8 14 10 12 12 8C13.2 5.6 15.8 4 19 4C19 8.5 17 12 13 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 20C9.5 16.5 13.5 14.5 20 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Committed Surgical Team',
    text: "Our surgeons' expertise covers the broad scope of general, vascular and trauma surgery.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="6.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3.5C14.5 5.2 16 8.3 16 12C16 15.7 14.5 18.8 12 20.5C9.5 18.8 8 15.7 8 12C8 8.3 9.5 5.2 12 3.5Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3.5 12C5.2 9.5 8.3 8 12 8C15.7 8 18.8 9.5 20.5 12C18.8 14.5 15.7 16 12 16C8.3 16 5.2 14.5 3.5 12Z" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: 'Modern Surgical Equipment',
    text: 'Our practice is equipped with the latest technology that allows us to perform the most modern treatments.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 4C12 7 10 9 7 9C7 6 9 4 12 4Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M20 12C17 12 15 10 15 7C18 7 20 9 20 12Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 20C12 17 14 15 17 15C17 18 15 20 12 20Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 12C7 12 9 14 9 17C6 17 4 15 4 12Z" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
]

export default function PhilosophySection() {
  return (
    <section className="reveal scroll-reveal full-bleed philosophy-section mt-6 sm:mt-8">
      <div className="philosophy-content">
        <div className="rounded-[2rem] border border-[#e3d8c8]/80 bg-white/78 p-6 backdrop-blur-sm md:p-10">
          <p className="philosophy-badge">WHY CHOOSE US?</p>
          <h3 className="mx-auto mt-5 max-w-4xl text-center font-heading text-3xl leading-tight text-slate-700 md:mt-6 md:text-5xl">
            Committed Surgical Team and Modern Surgical Equipment for personalized care.
          </h3>
          <p className="mx-auto mt-5 max-w-4xl text-center text-sm leading-relaxed text-slate-600 md:mt-6 md:text-lg">
            Our surgeons&apos; expertise covers the broad scope of general, vascular and trauma surgery.
            Our practice is equipped with the latest technology that allows us to perform the most modern
            treatments.
          </p>

          <div className="scroll-stagger mt-10 grid gap-8 md:mt-12 md:grid-cols-3">
            {philosophyItems.map((item) => (
              <article key={item.title} className="philosophy-point stagger-item">
                <span className="philosophy-icon" aria-hidden="true">{item.icon}</span>
                <h4 className="text-2xl font-semibold text-slate-700">{item.title}</h4>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{item.text}</p>
                <a
                  href="https://ijmc.ae/services"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-[#8a6b4c] underline decoration-2 underline-offset-4"
                >
                  know more
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
