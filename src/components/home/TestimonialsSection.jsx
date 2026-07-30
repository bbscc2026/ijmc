import SectionTitle from '../SectionTitle'
import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function TestimonialsSection({ testimonials }) {
  return (
    <section className="section-shell reveal scroll-reveal overflow-hidden bg-[#eef0e6]">
      <SectionTitle
        eyebrow="Client Feedback"
        title="Voices of Trust and Care"
        text="Real feedback from patients who trusted us for smile, skin, and wellness care."
      />
      <Swiper
        modules={[Autoplay]}
        className="scroll-stagger min-w-0"
        autoplay={
          testimonials.length > 1
            ? {
                delay: 2800,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        rewind={testimonials.length > 1}
        speed={900}
        grabCursor
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1200: {
            slidesPerView: 2,
          },
        }}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.name} className="h-auto">
            <article className="stagger-item interactive-lift h-full rounded-[0.85rem] border border-[#d8ddcd] bg-white p-5 shadow-[0_14px_34px_-30px_rgba(32,36,29,0.35)]">
              <p className="mb-3 text-[#8d9271]">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
              <p className="text-sm leading-relaxed text-slate-700">{item.text}</p>
              <p className="mt-4 text-sm font-bold text-slate-900">{item.name}</p>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
