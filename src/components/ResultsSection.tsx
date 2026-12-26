import { RESULT_CARDS } from '../data/storeData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function ResultsSection() {
  return (
    <section id="results" className="py-16 sm:py-20 lg:py-24 bg-[#FFFBF5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-[13px] font-medium text-[#967614] mb-2">
              Diverse Skin Tones · Verified Journeys
            </p>
            <h2 className="font-serif text-[2rem] sm:text-[2.55rem] font-semibold text-[#241A14] leading-[1.14] tracking-[-0.015em]">
              Real Skin. Real Results.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {RESULT_CARDS.map((card, idx) => (
            <Reveal key={card.id} delayMs={idx * 70} className="h-full">
              <article className="h-full flex flex-col bg-[#FFFDFA] rounded-[20px] overflow-hidden shadow-[0_12px_32px_-16px_rgba(36,26,20,0.14)] border border-[#241A14]/6">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE3D8]">
                  <SafeImage
                    src={card.image}
                    alt={card.imageAlt}
                    fallbackLabel={`${card.name}, ${card.country}`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#241A14]/75 via-[#241A14]/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[12px] text-[#FFFBF5]">
                    <span className="font-semibold">
                      {card.name}, {card.country}
                    </span>
                    <span className="font-medium opacity-95 tabular-nums">
                      {card.timeframe}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <h3 className="font-serif text-[20px] font-semibold text-[#241A14] leading-snug">
                    “{card.quote}”
                  </h3>

                  <p className="mt-2 text-[13px] text-[#75655A]">
                    Routine: {card.routine}
                  </p>

                  <div className="mt-auto pt-5 space-y-3">
                    {card.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="flex items-center justify-between text-[12px] mb-1">
                          <span className="text-[#594A40]">{m.label}</span>
                          <span className="font-semibold text-[#241A14] tabular-nums">
                            {m.value}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#EFE3D8] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#C9A227]"
                            style={{ width: `${m.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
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
