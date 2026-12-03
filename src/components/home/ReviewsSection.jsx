import { ExternalLink, MessageSquarePlus, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { businessData } from '../../data/businessData'
import { ActionButton } from '../common/Button'
import { ScrollReveal } from '../animations/ScrollReveal'

export function ReviewsSection() {
  const hasVerifiedReviews =
    businessData.reviews.confirmed && businessData.reviews.items.length > 0

  return (
    <section className="bg-[#E8D8C3]/50 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#795548] font-semibold mb-3">
            Google Reviews
          </p>
          <h2 className="font-display heading-lg text-[#30241E]">
            Share Your Experience at The Cornish Kitchen
          </h2>
          <p className="mt-3 text-[#75665D] text-base leading-relaxed">
            Visited us in Moonta Bay? Read customer feedback on Google or leave a review to let
            others know about your favourite pie, pasty, meal or coffee.
          </p>
        </ScrollReveal>

        {hasVerifiedReviews ? (
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: true }}
            className="pb-12"
          >
            {businessData.reviews.items.map((review, index) => (
              <SwiperSlide key={index}>
                <div className="bg-[#FFF8EE] rounded-3xl p-7 border border-[#795548]/12 h-full flex flex-col justify-between">
                  <p className="text-[#30241E] italic leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="mt-5 text-sm font-semibold text-[#795548]">— {review.author}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <ScrollReveal variant="fade-up">
            <div className="max-w-3xl mx-auto rounded-3xl bg-[#FFF8EE] border border-[#795548]/15 p-8 sm:p-10 shadow-xs text-center space-y-5">
              <div className="inline-flex items-center gap-1.5 text-[#C49152]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <h3 className="font-display text-2xl text-[#30241E]">
                Read &amp; Leave Google Reviews
              </h3>
              <p className="text-sm sm:text-base text-[#75665D] max-w-xl mx-auto">
                See what locals and Copper Coast travellers are saying on Google, or share your
                own review after visiting {businessData.address.short}.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <ActionButton
                  href={businessData.reviews.leaveReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  showArrow={false}
                >
                  <MessageSquarePlus className="w-4 h-4 mr-1.5 inline" aria-hidden="true" />
                  Leave a Google Review
                </ActionButton>
                <ActionButton
                  href={businessData.reviews.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  showArrow={false}
                >
                  <ExternalLink className="w-4 h-4 mr-1.5 inline" aria-hidden="true" />
                  View on Google Maps
                </ActionButton>
              </div>
            </div>
          </ScrollReveal>
        )}

        {hasVerifiedReviews && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ActionButton
              href={businessData.reviews.leaveReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              showArrow={false}
            >
              <MessageSquarePlus className="w-4 h-4 mr-1.5 inline" aria-hidden="true" />
              Leave a Google Review
            </ActionButton>
            <ActionButton
              href={businessData.reviews.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              showArrow={false}
            >
              <ExternalLink className="w-4 h-4 mr-1.5 inline" aria-hidden="true" />
              View on Google Maps
            </ActionButton>
          </div>
        )}
      </div>
    </section>
  )
}
