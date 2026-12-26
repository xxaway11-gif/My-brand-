import { Star } from 'lucide-react';
import { REVIEWS } from '../data/storeData';
import { Reveal } from './Reveal';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-16 sm:py-20 lg:py-24 bg-[#EFE3D8]/55 border-y border-[#241A14]/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <h2 className="font-serif text-[2rem] sm:text-[2.55rem] font-semibold text-[#241A14] leading-[1.14] tracking-[-0.015em]">
                50,000+ Happy Customers
              </h2>
              <p className="mt-2 text-[15px] text-[#594A40]">
                Trusted worldwide across Europe, North America, the UK, and Africa.
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-[15px] text-[#241A14]">
              <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-[#C9A227] text-[#C9A227]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-semibold tabular-nums">4.9 out of 5</span>
              <span className="text-[13px] text-[#75655A] tabular-nums">
                · 9,832 reviews
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {REVIEWS.map((review, idx) => (
            <Reveal key={review.id} delayMs={idx * 70} className="h-full">
              <article className="h-full flex flex-col bg-[#FFFBF5] rounded-[20px] p-6 sm:p-7 shadow-[0_10px_28px_-14px_rgba(36,26,20,0.12)] border border-[#241A14]/6">
                <div className="flex items-center gap-1 mb-4" aria-label="5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 fill-[#C9A227] text-[#C9A227]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="text-[15px] leading-[1.72] text-[#241A14] flex-1">
                  “{review.quote}”
                </blockquote>

                <footer className="mt-6 pt-4 border-t border-[#241A14]/10">
                  <p className="font-serif text-[17px] font-semibold text-[#241A14]">
                    {review.name}{' '}
                    <span className="font-sans text-[14px] font-normal text-[#75655A]">
                      — {review.country}
                    </span>
                  </p>
                  <p className="mt-1 text-[12px] text-[#75655A]">
                    Verified Buyer · {review.product}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
