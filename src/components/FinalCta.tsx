import { Reveal } from './Reveal';

export function FinalCta() {
  return (
    <section className="py-20 sm:py-24 bg-[#241A14] text-[#FFFBF5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="text-[13px] font-medium text-[#E5C96B] tracking-[0.04em] mb-3">
            30-Day Money-Back Guarantee
          </p>

          <h2 className="font-serif text-[2.25rem] sm:text-[3rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#FFFBF5]">
            Your Best Skin Starts Today
          </h2>

          <p className="mt-4 text-[16px] text-[#EFE3D8]/90 max-w-lg mx-auto leading-relaxed">
            Join 50,000+ customers across 30+ countries experiencing clearer, more luminous skin.
          </p>

          <div className="mt-9">
            <a
              href="#shop"
              className="inline-flex items-center justify-center rounded-full bg-[#C9A227] hover:bg-[#D8B33B] active:scale-[0.98] text-[#241A14] text-[15px] sm:text-[16px] font-semibold px-9 py-4 transition-all duration-150 whitespace-nowrap"
            >
              Shop Best Sellers
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
