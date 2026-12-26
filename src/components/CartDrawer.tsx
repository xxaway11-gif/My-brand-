import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  formatUsd,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  type Product,
} from '../data/storeData';
import { SafeImage } from './SafeImage';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  promoUnlocked: boolean;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  promoUnlocked,
}: CartDrawerProps) {
  const [checkedOutOrderId, setCheckedOutOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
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

  useEffect(() => {
    if (!isOpen) {
      const timer = window.setTimeout(() => setCheckedOutOrderId(null), 250);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );
  const discount = promoUnlocked ? subtotal * 0.15 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const shippingProgress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingCost = items.length === 0 || remainingForFreeShipping === 0 ? 0 : 8;
  const total = afterDiscount + shippingCost;

  const handleCheckout = () => {
    const orderNum = `LM-${Math.floor(4100 + Math.random() * 5800)}`;
    setCheckedOutOrderId(orderNum);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#241A14]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md h-full bg-[#FFFBF5] text-[#241A14] shadow-[-20px_0_60px_rgba(36,26,20,0.22)] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#241A14]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#241A14]" strokeWidth={1.7} aria-hidden="true" />
            <h2 className="font-serif text-[22px] font-semibold leading-none">
              Your Bag
            </h2>
            <span className="text-[13px] text-[#75655A] tabular-nums">
              ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#594A40] hover:bg-[#EFE3D8] hover:text-[#241A14] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {!checkedOutOrderId && items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F7EFE7] border-b border-[#241A14]/8">
            <p className="text-[13px] font-medium text-[#241A14] mb-2">
              {remainingForFreeShipping === 0
                ? 'You unlocked free worldwide express shipping!'
                : `Add ${formatUsd(remainingForFreeShipping)} more for free worldwide shipping`}
            </p>
            <div className="h-1.5 w-full rounded-full bg-[#EFE3D8] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#C9A227] transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOutOrderId ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-14 h-14 rounded-full bg-[#EFE3D8] text-[#967614] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-7 h-7" strokeWidth={1.7} aria-hidden="true" />
              </div>
              <h3 className="font-serif text-[26px] font-semibold text-[#241A14]">
                Order #{checkedOutOrderId} Placed
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#594A40] max-w-xs">
                Thank you for trying the LUMIÈRE Skin storefront. This is a front-end demo, so no real payment was processed.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 rounded-full bg-[#241A14] hover:bg-[#3A2B22] text-[#FFFBF5] text-[14px] font-semibold px-7 py-3 transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#C9A227] mb-4" strokeWidth={1.4} aria-hidden="true" />
              <h3 className="font-serif text-[22px] font-semibold text-[#241A14]">
                Your bag is empty
              </h3>
              <p className="mt-2 text-[14px] text-[#594A40] max-w-xs leading-relaxed">
                Explore our dermatologist-approved formulas to start your daily ritual.
              </p>
              <a
                href="#shop"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#241A14] hover:bg-[#3A2B22] text-[#FFFBF5] text-[14px] font-semibold px-6 py-3 transition-colors"
              >
                Shop Best Sellers
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#241A14]/10">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 h-20 rounded-[14px] overflow-hidden bg-[#EFE3D8] shrink-0">
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-[16px] font-semibold leading-snug text-[#241A14]">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#75655A] hover:text-[#241A14] p-1 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-[12px] text-[#75655A] mt-0.5">{product.size}</p>
                    <div className="mt-auto pt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#241A14]/15 bg-[#FFFDFA]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#241A14] hover:bg-[#EFE3D8] rounded-l-full transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-[13px] font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#241A14] hover:bg-[#EFE3D8] rounded-r-full transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-[15px] font-semibold text-[#241A14] tabular-nums">
                        {formatUsd(product.priceUsd * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary Footer */}
        {!checkedOutOrderId && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#241A14]/10 bg-[#FFFDFA] space-y-3">
            <div className="flex items-center justify-between text-[14px] text-[#594A40]">
              <span>Subtotal</span>
              <span className="font-medium text-[#241A14] tabular-nums">
                {formatUsd(subtotal)}
              </span>
            </div>

            {promoUnlocked && (
              <div className="flex items-center justify-between text-[14px] text-[#967614]">
                <span>First-order discount ({PROMO_CODE})</span>
                <span className="font-semibold tabular-nums">-{formatUsd(discount)}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-[14px] text-[#594A40]">
              <span>Worldwide Shipping</span>
              <span className="font-medium text-[#241A14] tabular-nums">
                {shippingCost === 0 ? 'Free' : formatUsd(shippingCost)}
              </span>
            </div>

            <div className="pt-3 border-t border-[#241A14]/10 flex items-center justify-between text-[16px] font-semibold text-[#241A14]">
              <span>Estimated Total</span>
              <span className="tabular-nums">{formatUsd(total)}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full mt-1 rounded-full bg-[#241A14] hover:bg-[#3A2B22] active:scale-[0.99] text-[#FFFBF5] text-[15px] font-semibold py-3.5 transition-all cursor-pointer"
            >
              Checkout · {formatUsd(total)}
            </button>

            <p className="text-[12px] text-center text-[#75655A]">
              Demo storefront · No payment is charged
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
