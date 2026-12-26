import { useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROMO_CODE } from '../data/storeData';
import { Reveal } from './Reveal';

interface EmailCaptureProps {
  promoUnlocked: boolean;
  onUnlockPromo: () => void;
}

export function EmailCapture({ promoUnlocked, onUnlockPromo }: EmailCaptureProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onUnlockPromo();
    setEmail('');
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROMO_CODE).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#EFE3D8]/70 border-y border-[#241A14]/8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <Reveal>
          <p className="text-[13px] font-medium text-[#967614] mb-2">
            Welcome Offer
          </p>
          <h2 className="font-serif text-[2rem] sm:text-[2.45rem] font-semibold text-[#241A14] leading-[1.15] tracking-[-0.015em]">
            Get 15% Off Your First Order
          </h2>

          {promoUnlocked ? (
            <div className="mt-7 p-6 rounded-[20px] bg-[#FFFBF5] shadow-[0_10px_30px_-14px_rgba(36,26,20,0.12)] inline-flex flex-col items-center">
              <p className="text-[14px] text-[#594A40] mb-3">
                Your 15% welcome discount is automatically applied in your bag:
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#EFE3D8] hover:bg-[#E5D4C5] text-[#241A14] font-semibold tracking-[0.08em] text-[15px] transition-colors cursor-pointer"
              >
                <span>{PROMO_CODE}</span>
                {copied ? (
                  <Check className="w-4 h-4 text-[#967614]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 text-[#594A40]" aria-hidden="true" />
                )}
              </button>
              <p className="mt-2.5 text-[12px] text-[#75655A]">
                {copied ? 'Code copied to clipboard' : 'Tap to copy code'}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email address"
                autoComplete="email"
                className="flex-1 rounded-full bg-[#FFFBF5] border border-[#241A14]/15 px-5 py-3.5 text-[15px] text-[#241A14] placeholder:text-[#75655A] focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/25"
              />
              <button
                type="submit"
                className="rounded-full bg-[#241A14] hover:bg-[#3A2B22] active:scale-[0.98] text-[#FFFBF5] text-[15px] font-semibold px-7 py-3.5 transition-all whitespace-nowrap cursor-pointer"
              >
                Claim 15% Off
              </button>
            </form>
          )}

          {error && (
            <p className="mt-2.5 text-[13px] text-[#9E2A2B] font-medium" role="alert">
              {error}
            </p>
          )}

          <p className="mt-4 text-[13px] text-[#75655A]">
            Join 50,000+ subscribers. No spam.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
