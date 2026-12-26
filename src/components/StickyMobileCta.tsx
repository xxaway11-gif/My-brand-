import { formatUsd } from '../data/storeData';

interface StickyMobileCtaProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

export function StickyMobileCta({
  cartCount,
  cartSubtotal,
  onOpenCart,
}: StickyMobileCtaProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FFFBF5]/95 backdrop-blur-md border-t border-[#241A14]/12 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick shop bar"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-[#75655A] leading-tight">
            {cartCount > 0 ? `${cartCount} in bag` : 'Best Sellers'}
          </p>
          <p className="text-[16px] font-bold text-[#241A14] tabular-nums leading-tight">
            {cartCount > 0 ? formatUsd(cartSubtotal) : 'From $24'}
          </p>
        </div>

        {cartCount > 0 ? (
          <button
            type="button"
            onClick={onOpenCart}
            className="h-11 px-7 rounded-full bg-[#241A14] hover:bg-[#3A2B22] text-[#FFFBF5] text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            View Bag
          </button>
        ) : (
          <a
            href="#shop"
            className="h-11 px-7 rounded-full bg-[#241A14] hover:bg-[#3A2B22] text-[#FFFBF5] text-[14px] font-semibold inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-colors"
          >
            Shop Now
          </a>
        )}
      </div>
    </div>
  );
}
