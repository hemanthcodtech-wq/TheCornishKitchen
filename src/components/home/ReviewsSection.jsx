import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { businessData } from '../../data/businessData'
import { ScrollReveal } from '../animations/ScrollReveal'

/**
 * Displays verified client-provided reviews only.
 * Stays hidden while businessData.reviews.confirmed is false.
 */
export function ReviewsSection() {
  if (!businessData.reviews.confirmed || businessData.reviews.items.length === 0) {
    return null
  }

  return (
    <section className="bg-[#E8D8C3]/60 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-3">
            Community Voices
          </p>
          <h2 className="font-display heading-lg text-[#30241E]">
            Loved by Locals &amp; Visitors
          </h2>
        </ScrollReveal>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5500, disableOnInteraction: true }}
          className="pb-12"
        >
          {businessData.reviews.items.map((review, idx) => (
            <SwiperSlide key={idx}>
              <blockquote className="bg-[#FFF8EE] rounded-3xl p-7 border border-[#795548]/12 h-full flex flex-col justify-between">
                <p className="text-[#30241E] leading-relaxed italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-5 pt-4 border-t border-[#795548]/12 text-sm font-medium text-[#795548]">
                  — {review.author}
                </footer>
              </blockquote>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
