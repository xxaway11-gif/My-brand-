import { Reveal } from './Reveal';

const STEPS = [
  {
    number: '01',
    title: 'Choose your products',
    description:
      'Build a simple daily ritual from our dermatologist-approved essentials or take the 30-second skin quiz.',
  },
  {
    number: '02',
    title: 'We ship worldwide in 3–5 days',
    description:
      'Orders dispatch within 24 hours via tracked express delivery to 30+ countries. Free shipping over $75.',
  },
  {
    number: '03',
    title: 'See visible results in 4 weeks or your money back',
    description:
      'Enjoy brighter, clearer, calmer skin backed by our straightforward 30-day money-back guarantee.',
  },
];

export function HowToOrder() {
  return (
    <section className="py-16 sm:py-20 bg-[#FFFDFA] border-b border-[#241A14]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[13px] font-medium text-[#967614] mb-2">
              Effortless Delivery Worldwide
            </p>
            <h2 className="font-serif text-[2rem] sm:text-[2.45rem] font-semibold text-[#241A14] leading-[1.15] tracking-[-0.015em]">
              How It Works
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {STEPS.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 70}>
              <div className="flex flex-col items-start h-full pt-6 border-t border-[#C9A227]/45">
                <span className="font-serif text-[2.25rem] font-semibold text-[#967614] leading-none tabular-nums mb-3">
                  {step.number}
                </span>
                <h3 className="font-serif text-[21px] font-semibold text-[#241A14] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#594A40]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
