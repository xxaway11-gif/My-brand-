import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Results', href: '#results' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#C9A227] text-[#241A14]">
        <div className="max-w-6xl mx-auto px-4 py-2 text-center">
          <p className="text-[12px] sm:text-[13px] font-medium leading-snug tracking-[0.01em]">
            Free worldwide shipping on orders over $75
            <span className="mx-2 opacity-70" aria-hidden="true">
              |
            </span>
            30-day money-back guarantee
          </p>
        </div>
      </div>

      {/* 2. Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FFFBF5]/95 backdrop-blur-md border-b border-[#241A14]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-[23px] sm:text-[26px] font-semibold tracking-[0.14em] text-[#241A14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] rounded-sm"
          >
            LUMIÈRE
          </a>

          {/* Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#594A40]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#241A14] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C9A227] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Bag + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-[#241A14] hover:bg-[#EFE3D8] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#241A14] text-[#FFFBF5] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="#shop"
              className="inline-flex items-center justify-center rounded-full bg-[#241A14] hover:bg-[#3A2B22] active:scale-[0.98] text-[#FFFBF5] text-[13px] sm:text-[14px] font-semibold px-4 sm:px-5 py-2.5 transition-all duration-150 whitespace-nowrap shrink-0"
            >
              Shop Now
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#241A14] hover:bg-[#EFE3D8] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden border-t border-[#241A14]/10 bg-[#FFFBF5] px-4 py-2"
          >
            <div className="flex flex-col divide-y divide-[#241A14]/8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-[15px] font-medium text-[#241A14] hover:text-[#967614] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
