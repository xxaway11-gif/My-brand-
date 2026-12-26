import { ArrowDown, Leaf, ShieldCheck, RotateCcw } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOpenQuiz: () => void;
}

export function Hero({ onOpenQuiz }: HeroProps) {
  return (
    <section
      id="top"
      className="relative bg-[#FFFBF5] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#967614] tracking-[0.02em] mb-4">
              <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Dermatologist Approved</span>
            </p>

            <h1 className="font-serif text-[2.35rem] sm:text-[3.15rem] lg:text-[3.65rem] font-semibold text-[#241A14] leading-[1.08] tracking-[-0.02em] max-w-xl">
              Clear, Radiant Skin. Backed By Science.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-[#594A40] max-w-lg">
              Clean, effective skincare for acne, dark spots, and uneven tone.
              Loved by{' '}
              <strong className="font-semibold text-[#241A14] tabular-nums">50,000+</strong>{' '}
              customers in{' '}
              <strong className="font-semibold text-[#241A14] tabular-nums">30+</strong>{' '}
              countries.
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#shop"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#241A14] hover:bg-[#3A2B22] active:scale-[0.98] text-[#FFFBF5] text-[15px] font-semibold px-7 py-3.5 transition-all duration-150 whitespace-nowrap"
              >
                <span>Shop Best Sellers</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenQuiz}
                className="inline-flex items-center justify-center rounded-full border border-[#241A14]/25 bg-transparent hover:bg-[#EFE3D8]/70 active:scale-[0.98] text-[#241A14] text-[15px] font-semibold px-7 py-3.5 transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                Take The Skin Quiz
              </button>
            </div>

            {/* Clean Trust Row */}
            <div className="mt-9 pt-6 border-t border-[#241A14]/12 w-full">
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                <li className="flex items-center gap-2.5 text-[13px] sm:text-[14px] font-medium text-[#241A14]">
                  <ShieldCheck
                    className="w-4 h-4 text-[#967614] shrink-0"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">Cruelty Free</span>
                </li>
                <li className="flex items-center gap-2.5 text-[13px] sm:text-[14px] font-medium text-[#241A14]">
                  <Leaf
                    className="w-4 h-4 text-[#967614] shrink-0"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">Vegan Formulas</span>
                </li>
                <li className="flex items-center gap-2.5 text-[13px] sm:text-[14px] font-medium text-[#241A14]">
                  <RotateCcw
                    className="w-4 h-4 text-[#967614] shrink-0"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">30-Day Guarantee</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Editorial Image */}
          <div className="lg:col-span-6">
            <figure className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-[#EFE3D8] shadow-[0_24px_60px_-20px_rgba(36,26,20,0.2)]">
                <SafeImage
                  src="/src/assets/images/hero_glowing_skin_1798246877078.jpg"
                  alt="Smiling woman with radiant glowing skin holding a LUMIÈRE serum dropper bottle"
                  fallbackLabel="LUMIÈRE Skin"
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-[12px] text-[#75655A] px-1">
                <span>Formulated for every skin tone · Clinically tested actives</span>
                <span className="font-semibold text-[#241A14] tabular-nums shrink-0">
                  4.9 / 5 avg
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
