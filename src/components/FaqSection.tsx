import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/storeData';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  onOpenQuiz: () => void;
}

export function FaqSection({ onOpenQuiz }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-[#FFFBF5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[13px] font-medium text-[#967614] mb-2">
              Everything You Need to Know
            </p>
            <h2 className="font-serif text-[2rem] sm:text-[2.45rem] font-semibold text-[#241A14] leading-[1.15] tracking-[-0.015em]">
              Frequently Asked Questions
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="divide-y divide-[#241A14]/12 border-y border-[#241A14]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `lumiere-faq-panel-${idx}`;
              const triggerId = `lumiere-faq-trigger-${idx}`;

              return (
                <div key={item.question}>
                  <h3 className="font-sans">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left text-[16px] sm:text-[17px] font-semibold text-[#241A14] hover:text-[#967614] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#967614] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-6 text-[15px] leading-[1.7] text-[#594A40]"
                    >
                      <p>{item.answer}</p>
                      {item.hasQuizLink && (
                        <button
                          type="button"
                          onClick={onOpenQuiz}
                          className="mt-3 text-[14px] font-semibold text-[#241A14] underline underline-offset-4 hover:text-[#967614] transition-colors cursor-pointer"
                        >
                          Take the 30-second Skin Quiz →
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
