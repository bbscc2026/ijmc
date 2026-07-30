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
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#eef0e6]">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-6 flex">
            <span className="rounded-full border border-[#d8ddcd] bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a]">
              WHY CHOOSE US
            </span>
          </div>
          <h2 className="max-w-3xl font-heading text-3xl leading-[1.08] text-[#20241d] sm:text-4xl md:text-5xl lg:text-6xl">
            Committed Surgical Team and Modern Surgical Equipment.
          </h2>
        </div>
        <div className="max-w-md lg:pb-2">
          <p className="text-[1.05rem] leading-relaxed text-slate-600">
            Our surgeons&apos; expertise covers the broad scope of general, vascular and trauma surgery.
            Equipped with the latest technology for modern treatments.
          </p>
        </div>
      </div>

      <div className="scroll-stagger grid gap-4 md:grid-cols-3">
        {philosophyItems.map((item) => (
          <article key={item.title} className="philosophy-point stagger-item interactive-lift flex flex-col justify-between rounded-[0.85rem] border border-[#d8ddcd] bg-white p-6 shadow-sm sm:p-8 lg:min-h-[380px] lg:p-10">
            <div>
              <span className="philosophy-icon mb-6 block text-[#8d9271]" aria-hidden="true">{item.icon}</span>
              <h4 className="font-heading text-2xl leading-[1.12] text-[#20241d] sm:text-3xl">{item.title}</h4>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-slate-600">{item.text}</p>
            </div>
            <a
              href="https://ijmc.ae/services"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex text-xs font-bold uppercase tracking-[0.15em] text-[#5d634a] transition-colors hover:text-[#20241d]"
            >
              know more <span className="ml-2">&rarr;</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
