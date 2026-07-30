import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'

export default function SpecialistsSection({ specialists, destinationText }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = specialists.length
  const activeDoctor = specialists[activeIndex] ?? specialists[0]
  const shortIntro = destinationText.split('. ').slice(0, 2).join('. ').trim()
  const featuredSnippet = useMemo(
    () => activeDoctor?.treatments?.slice(0, 2).join(' & ') ?? activeDoctor?.focus ?? '',
    [activeDoctor],
  )

  if (!total) return null

  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-transparent">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.12em] text-[#5d634a]">Who Are We</p>
          <h2 className="mt-2 font-heading text-3xl leading-[1] text-[#20241d] sm:text-5xl">OUR TEAM</h2>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-slate-600">
            {shortIntro}.
          </p>
        </div>
        <div className="hidden items-center gap-3 self-end md:flex">
          <button
            type="button"
            aria-label="Previous specialist"
            className="team-prev inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#8d9271] text-xl text-white shadow-[0_16px_30px_-24px_rgba(93,99,74,0.9)] transition hover:-translate-y-0.5 hover:bg-[#5d634a]"
          >
            &larr;
          </button>
          <button
            type="button"
            aria-label="Next specialist"
            className="team-next inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#8d9271] text-xl text-white shadow-[0_16px_30px_-24px_rgba(93,99,74,0.9)] transition hover:-translate-y-0.5 hover:bg-[#5d634a]"
          >
            &rarr;
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.28fr_0.72fr]">
        <article className="brand-panel stagger-item interactive-lift rounded-[0.85rem] p-6 text-white sm:p-8 lg:min-h-[480px]">
          <div className="flex items-start justify-between text-[2rem]">
            <p className="text-sm uppercase tracking-[0.12em] text-white/70">Meet Us</p>
            <span className="text-3xl text-white/70">&nearr;</span>
          </div>
          <h3 className="mt-14 font-heading text-3xl leading-[1.05] sm:mt-20 sm:text-4xl lg:mt-28">We are a team of experts</h3>
          <p className="mt-5 text-base leading-relaxed text-white/84">
            {featuredSnippet}. Our clinic stands at the forefront of dental innovation and
            patient care, with each treatment designed around your goals.
          </p>
          <Link to="/about" className="mt-8 inline-flex rounded-full bg-white px-7 py-3 text-lg font-semibold text-[#343827] transition hover:-translate-y-0.5 hover:bg-[#f1f3ea]">
            ABOUT US
          </Link>
        </article>

        <Swiper
          modules={[Navigation, Autoplay]}
          className="min-w-0 h-full w-full overflow-hidden rounded-[0.85rem]"
          navigation={{ prevEl: '.team-prev', nextEl: '.team-next' }}
          autoplay={
            total > 1
              ? {
                  delay: 2800,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          loop={total > 1}
          speed={900}
          slidesPerView={1}
          spaceBetween={16}
          watchOverflow
          onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {specialists.map((doctor) => (
            <SwiperSlide key={doctor.name} className="h-auto">
              <article className="grid h-full gap-4 lg:grid-cols-[0.64fr_0.36fr]">
                <div className="relative h-full min-h-[320px] overflow-hidden rounded-[0.85rem] sm:min-h-[400px] lg:min-h-0">
                  <img src={doctor.image} alt={doctor.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105" />
                </div>
                <div className="surface-panel flex h-full flex-col justify-end rounded-[0.85rem] p-6 sm:p-8">
                  <h3 className="font-heading text-3xl leading-[1.08] text-[#20241d] sm:text-4xl">{doctor.name}</h3>
                  <p className="mt-5 text-base leading-relaxed text-slate-600 sm:mt-8 sm:text-[1.03rem]">
                    {doctor.focus}. Delivering thoughtful treatment planning and patient-focused care
                    for healthy, confident smiles.
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
