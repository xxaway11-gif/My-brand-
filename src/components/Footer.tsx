import { useState } from 'react';
import { X } from 'lucide-react';

type InfoModalType = 'about' | 'contact' | 'shipping' | null;

const INFO_CONTENT: Record<
  Exclude<InfoModalType, null>,
  { title: string; body: string }
> = {
  about: {
    title: 'About LUMIÈRE Skin',
    body: 'LUMIÈRE Skin formulates clean, clinical-grade essentials designed for real skin across every complexion and climate. Every bottle is vegan, cruelty-free, dermatologist-tested, and shipped worldwide to over 30 countries.',
  },
  contact: {
    title: 'Contact Concierge',
    body: 'Questions about your routine or an existing order? Reach our global skincare concierge at care@lumiereskin.com. We reply within one business day across all time zones.',
  },
  shipping: {
    title: 'Shipping & Returns',
    body: 'Express tracked shipping takes 3–5 business days worldwide and is free on orders over $75. Not satisfied with your results? Email care@lumiereskin.com within 30 days of delivery for a full refund under our 30-day money-back guarantee.',
  },
};

export function Footer() {
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  return (
    <>
      <footer className="bg-[#FFFBF5] border-t border-[#241A14]/10 pt-14 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-12 text-[#241A14]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#241A14]/10">
            {/* Brand */}
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-serif text-[26px] font-semibold tracking-[0.14em] text-[#241A14]"
              >
                LUMIÈRE
              </a>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#594A40] max-w-sm">
                Science-backed, clean skincare formulated for every skin tone and shipped express worldwide.
              </p>

              {/* Social Icons: Instagram, TikTok, X */}
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="#top"
                  aria-label="LUMIÈRE Skin on Instagram"
                  className="w-9 h-9 rounded-full border border-[#241A14]/15 inline-flex items-center justify-center text-[#241A14] hover:bg-[#EFE3D8] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="#top"
                  aria-label="LUMIÈRE Skin on TikTok"
                  className="w-9 h-9 rounded-full border border-[#241A14]/15 inline-flex items-center justify-center text-[#241A14] hover:bg-[#EFE3D8] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                    <path d="M16.5 3h-2.7v11.3a2.6 2.6 0 1 1-2.1-2.55V9.02A5.3 5.3 0 1 0 16.5 14.3V8.8a6.7 6.7 0 0 0 3.9 1.25V7.4a4 4 0 0 1-3.9-4.4Z" />
                  </svg>
                </a>
                <a
                  href="#top"
                  aria-label="LUMIÈRE Skin on X"
                  className="w-9 h-9 rounded-full border border-[#241A14]/15 inline-flex items-center justify-center text-[#241A14] hover:bg-[#EFE3D8] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.88-6.4L6.49 22H3.38l7.24-8.28L2.95 2h6.4l4.42 5.84L18.9 2Zm-1.1 18h1.73L8.4 3.9H6.54L17.8 20Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-4 space-y-2.5 text-[14px] text-[#594A40]">
              <h3 className="font-sans text-[13px] font-semibold text-[#241A14] mb-3">
                Explore
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a href="#shop" className="hover:text-[#241A14] transition-colors">
                    Shop
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('about')}
                    className="hover:text-[#241A14] transition-colors cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('contact')}
                    className="hover:text-[#241A14] transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('shipping')}
                    className="hover:text-[#241A14] transition-colors cursor-pointer"
                  >
                    Shipping &amp; Returns
                  </button>
                </li>
              </ul>
            </div>

            {/* Accepted Payments */}
            <div className="md:col-span-3">
              <h3 className="font-sans text-[13px] font-semibold text-[#241A14] mb-3">
                Secure Payments
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {/* Visa */}
                <span className="inline-flex items-center justify-center h-8 px-2.5 rounded-md border border-[#241A14]/12 bg-[#FFFDFA] text-[11px] font-bold tracking-[0.06em] text-[#1A1F71]">
                  VISA
                </span>
                {/* Mastercard */}
                <span
                  className="inline-flex items-center justify-center gap-1 h-8 px-2.5 rounded-md border border-[#241A14]/12 bg-[#FFFDFA]"
                  aria-label="Mastercard"
                >
                  <svg viewBox="0 0 32 20" className="w-7 h-4" aria-hidden="true">
                    <circle cx="12" cy="10" r="8" fill="#EB001B" />
                    <circle cx="20" cy="10" r="8" fill="#F79E1B" fillOpacity="0.9" />
                  </svg>
                </span>
                {/* PayPal */}
                <span className="inline-flex items-center justify-center h-8 px-2.5 rounded-md border border-[#241A14]/12 bg-[#FFFDFA] text-[11px] font-bold italic text-[#003087]">
                  Pay<span className="text-[#0079C1]">Pal</span>
                </span>
                {/* Apple Pay */}
                <span className="inline-flex items-center justify-center gap-1 h-8 px-2.5 rounded-md border border-[#241A14]/12 bg-[#FFFDFA] text-[11px] font-semibold text-[#241A14]">
                  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor" aria-hidden="true">
                    <path d="M16.37 12.6c-.02-2.1 1.72-3.12 1.8-3.17-.98-1.43-2.5-1.63-3.04-1.65-1.29-.13-2.52.76-3.18.76-.66 0-1.67-.74-2.74-.72-1.41.02-2.71.82-3.44 2.08-1.47 2.55-.38 6.32 1.05 8.39.7 1.01 1.53 2.15 2.63 2.11 1.05-.04 1.45-.68 2.72-.68 1.27 0 1.63.68 2.74.66 1.13-.02 1.85-1.03 2.54-2.05.8-1.17 1.13-2.31 1.15-2.37-.03-.01-2.21-.85-2.23-3.36ZM14.28 6.38c.58-.7.97-1.68.86-2.66-.83.03-1.85.56-2.45 1.26-.53.62-1 1.62-.87 2.57.93.07 1.88-.47 2.46-1.17Z" />
                  </svg>
                  <span>Pay</span>
                </span>
              </div>
              <p className="mt-3 text-[12px] text-[#75655A]">
                Ships worldwide in 3–5 business days.
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-[#75655A]">
            <p>© {new Date().getFullYear()} LUMIÈRE Skin. All rights reserved.</p>
            <p>Cruelty Free · Vegan · Dermatologist Tested</p>
          </div>
        </div>
      </footer>

      {/* Footer Info Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={INFO_CONTENT[infoModal].title}
        >
          <div
            className="fixed inset-0 bg-[#241A14]/45 backdrop-blur-[2px]"
            onClick={() => setInfoModal(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md rounded-[22px] bg-[#FFFBF5] p-6 sm:p-7 shadow-[0_24px_64px_rgba(36,26,20,0.25)]">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="font-serif text-[22px] font-semibold text-[#241A14]">
                {INFO_CONTENT[infoModal].title}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#594A40] hover:bg-[#EFE3D8] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-[15px] leading-[1.7] text-[#594A40]">
              {INFO_CONTENT[infoModal].body}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
