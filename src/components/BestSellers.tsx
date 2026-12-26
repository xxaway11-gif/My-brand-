import { Star } from 'lucide-react';
import { BEST_SELLERS, formatUsd, type Product } from '../data/storeData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface BestSellersProps {
  onAddToBag: (product: Product) => void;
}

export function BestSellers({ onAddToBag }: BestSellersProps) {
  return (
    <section
      id="shop"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFDFA] border-t border-[#241A14]/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <h2 className="font-serif text-[2rem] sm:text-[2.55rem] font-semibold text-[#241A14] leading-[1.14] tracking-[-0.015em]">
                Best Sellers
              </h2>
              <p className="mt-2 text-[15px] sm:text-[16px] text-[#594A40]">
                Our most loved formulas, restocked 12 times
              </p>
            </div>
            <p className="text-[13px] text-[#75655A] tabular-nums">
              Free worldwide shipping over $75 · 30-day guarantee
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {BEST_SELLERS.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 60} className="h-full">
              <article className="group h-full flex flex-col bg-[#FFFBF5] rounded-[20px] overflow-hidden shadow-[0_10px_28px_-14px_rgba(36,26,20,0.12)] hover:shadow-[0_18px_38px_-16px_rgba(36,26,20,0.2)] hover:-translate-y-0.5 transition-all duration-200 border border-[#241A14]/6">
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE3D8]">
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-center justify-between gap-2 text-[12px] mb-2">
                    <span className="font-semibold text-[#967614]">
                      {product.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#241A14] tabular-nums">
                      <Star
                        className="w-3.5 h-3.5 fill-[#C9A227] text-[#C9A227]"
                        aria-hidden="true"
                      />
                      {product.rating}
                      <span className="font-normal text-[#75655A]">
                        ({product.reviewCount.toLocaleString()})
                      </span>
                    </span>
                  </div>

                  <h3 className="font-serif text-[19px] font-semibold text-[#241A14] leading-snug">
                    {product.name}
                  </h3>

                  <p className="mt-1.5 text-[14px] text-[#594A40] leading-relaxed">
                    {product.benefit}
                  </p>

                  <p className="mt-2 text-[12px] text-[#75655A] leading-relaxed">
                    {product.size}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline gap-2.5 mb-4 border-t border-[#241A14]/8 pt-4">
                      <span className="text-[20px] font-bold text-[#241A14] tabular-nums">
                        {formatUsd(product.priceUsd)}
                      </span>
                      <span className="text-[14px] text-[#75655A] line-through tabular-nums">
                        {formatUsd(product.oldPriceUsd)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToBag(product)}
                      className="w-full rounded-full bg-[#241A14] hover:bg-[#3A2B22] active:scale-[0.98] text-[#FFFBF5] text-[14px] font-semibold py-3 transition-all duration-150 whitespace-nowrap cursor-pointer"
                    >
                      Add To Bag
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
