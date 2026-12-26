import { FlaskConical, Globe, Leaf, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';

const PILLARS = [
  {
    icon: Leaf,
    title: 'Clean Ingredients',
    description:
      'High-potency, transparent formulas free from parabens, sulfates, mineral oil, and synthetic fragrance.',
  },
  {
    icon: FlaskConical,
    title: 'Dermatologist Tested',
    description:
      'Clinically reviewed for safety and efficacy across sensitive, acne-prone, and melanin-rich skin tones.',
  },
  {
    icon: ShieldCheck,
    title: 'Cruelty Free',
    description:
      '100% vegan actives sourced responsibly and never tested on animals—certified gentle for daily use.',
  },
  {
    icon: Globe,
    title: 'Worldwide Shipping',
    description:
      'Tracked express delivery to 30+ countries in 3–5 business days, free on orders over $75.',
  },
];

export function TrustSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#EFE3D8]/60 border-y border-[#241A14]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl mb-10 sm:mb-12">
            <p className="text-[13px] font-medium text-[#967614] mb-2">
              Formulation Standards
            </p>
            <h2 className="font-serif text-[2rem] sm:text-[2.45rem] font-semibold text-[#241A14] leading-[1.15] tracking-[-0.015em]">
              Why LUMIÈRE
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-9">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 60}>
                <div className="flex flex-col items-start h-full pt-5 border-t border-[#241A14]/15">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFFBF5] text-[#967614] flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(36,26,20,0.16)] mb-4">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-[20px] font-semibold text-[#241A14] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#594A40]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
