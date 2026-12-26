import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { BEST_SELLERS, formatUsd, type Product } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface SkinQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProducts: (products: Product[]) => void;
}

const CONCERNS = [
  { id: 'dark-spots', label: 'Dark spots & dullness' },
  { id: 'acne', label: 'Acne & excess oil' },
  { id: 'hydration', label: 'Dryness & barrier repair' },
  { id: 'protection', label: 'Daily glow & UV protection' },
];

const SKIN_TYPES = [
  { id: 'oily', label: 'Oily or combination' },
  { id: 'dry', label: 'Dry or dehydrated' },
  { id: 'normal', label: 'Balanced / Normal' },
  { id: 'sensitive', label: 'Sensitive & reactive' },
];

export function SkinQuizModal({
  isOpen,
  onClose,
  onAddProducts,
}: SkinQuizModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [concern, setConcern] = useState<string>('dark-spots');
  const [skinType, setSkinType] = useState<string>('normal');

  useEffect(() => {
    if (!isOpen) {
      const t = window.setTimeout(() => setStep(1), 200);
      return () => window.clearTimeout(t);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getRecommended = (): Product[] => {
    const spf = BEST_SELLERS.find((p) => p.id === 'invisible-sunscreen-spf50')!;
    const vitC = BEST_SELLERS.find((p) => p.id === 'vitamin-c-serum-15')!;
    const cleanser = BEST_SELLERS.find((p) => p.id === 'gentle-foaming-cleanser')!;
    const hydra = BEST_SELLERS.find((p) => p.id === 'hydra-glow-moisturizer')!;

    if (concern === 'acne') return [cleanser, spf];
    if (concern === 'hydration' || skinType === 'dry') return [hydra, spf];
    if (concern === 'protection') return [vitC, hydra, spf];
    return [vitC, spf];
  };

  const recommended = getRecommended();
  const bundlePrice = recommended.reduce((sum, p) => sum + p.priceUsd, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="LUMIÈRE Skin Quiz"
    >
      <div
        className="fixed inset-0 bg-[#241A14]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-[24px] bg-[#FFFBF5] text-[#241A14] shadow-[0_28px_80px_rgba(36,26,20,0.28)] overflow-hidden">
        <div className="px-6 py-5 border-b border-[#241A14]/10 flex items-center justify-between">
          <div>
            <p className="text-[12px] font-medium text-[#967614]">
              Personalized Consultation · Step {step} of 3
            </p>
            <h2 className="font-serif text-[22px] font-semibold mt-0.5">
              Find Your Ritual
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quiz"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#594A40] hover:bg-[#EFE3D8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div>
              <h3 className="font-serif text-[20px] font-semibold mb-4">
                What is your primary skin goal?
              </h3>
              <div className="space-y-2.5">
                {CONCERNS.map((opt) => {
                  const selected = concern === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConcern(opt.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'border-[#C9A227] bg-[#F7EFE7] text-[#241A14] font-semibold'
                          : 'border-[#241A14]/12 bg-[#FFFDFA] text-[#594A40] hover:border-[#241A14]/30'
                      }`}
                    >
                      <span className="text-[15px]">{opt.label}</span>
                      {selected && (
                        <Check className="w-4 h-4 text-[#967614]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full mt-6 rounded-full bg-[#241A14] hover:bg-[#3A2B22] text-[#FFFBF5] text-[15px] font-semibold py-3.5 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="font-serif text-[20px] font-semibold mb-4">
                How does your skin usually feel?
              </h3>
              <div className="space-y-2.5">
                {SKIN_TYPES.map((opt) => {
                  const selected = skinType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSkinType(opt.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'border-[#C9A227] bg-[#F7EFE7] text-[#241A14] font-semibold'
                          : 'border-[#241A14]/12 bg-[#FFFDFA] text-[#594A40] hover:border-[#241A14]/30'
                      }`}
                    >
                      <span className="text-[15px]">{opt.label}</span>
                      {selected && (
                        <Check className="w-4 h-4 text-[#967614]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3.5 rounded-full border border-[#241A14]/20 text-[14px] font-semibold text-[#241A14] hover:bg-[#EFE3D8] transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 rounded-full bg-[#241A14] hover:bg-[#3A2B22] text-[#FFFBF5] text-[15px] font-semibold py-3.5 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>See My Match</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="font-serif text-[22px] font-semibold">
                Your Recommended Routine
              </h3>
              <p className="mt-1 text-[14px] text-[#594A40]">
                Dermatologist-balanced for {SKIN_TYPES.find((s) => s.id === skinType)?.label.toLowerCase()} skin.
              </p>

              <div className="mt-5 space-y-3">
                {recommended.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#F7EFE7]"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EFE3D8] shrink-0">
                      <SafeImage
                        src={prod.image}
                        alt={prod.imageAlt}
                        fallbackLabel={prod.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-[16px] font-semibold text-[#241A14] truncate">
                        {prod.name}
                      </p>
                      <p className="text-[13px] text-[#594A40]">{prod.benefit}</p>
                    </div>
                    <span className="text-[15px] font-semibold text-[#241A14] tabular-nums pr-1">
                      {formatUsd(prod.priceUsd)}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddProducts(recommended);
                  onClose();
                }}
                className="w-full mt-6 rounded-full bg-[#241A14] hover:bg-[#3A2B22] text-[#FFFBF5] text-[15px] font-semibold py-3.5 transition-colors cursor-pointer"
              >
                Add Routine To Bag · {formatUsd(bundlePrice)}
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full mt-2.5 text-[13px] font-medium text-[#75655A] hover:text-[#241A14] py-2 transition-colors cursor-pointer"
              >
                Retake quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
