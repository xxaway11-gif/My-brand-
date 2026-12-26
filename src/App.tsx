import { useEffect, useState } from 'react';
import { BestSellers } from './components/BestSellers';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { EmailCapture } from './components/EmailCapture';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowToOrder } from './components/HowToOrder';
import { ResultsSection } from './components/ResultsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SkinQuizModal } from './components/SkinQuizModal';
import { StickyMobileCta } from './components/StickyMobileCta';
import { TrustSection } from './components/TrustSection';
import { BEST_SELLERS, type Product } from './data/storeData';

const CART_STORAGE_KEY = 'lumiere_cart_v1';
const PROMO_STORAGE_KEY = 'lumiere_promo_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
    return parsed
      .map((entry) => {
        const product = BEST_SELLERS.find((p) => p.id === entry.id);
        if (!product || entry.quantity <= 0) return null;
        return { product, quantity: entry.quantity };
      })
      .filter((x): x is CartItem => x !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [promoUnlocked, setPromoUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PROMO_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      const compact = cart.map((i) => ({ id: i.product.id, quantity: i.quantity }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (promoUnlocked) {
        localStorage.setItem(PROMO_STORAGE_KEY, 'true');
      }
    } catch {
      // ignore storage errors
    }
  }, [promoUnlocked]);

  const addProductsToBag = (products: Product[]) => {
    setCart((prev) => {
      const next = [...prev];
      for (const product of products) {
        const existingIndex = next.findIndex((i) => i.product.id === product.id);
        if (existingIndex >= 0) {
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + 1,
          };
        } else {
          next.push({ product, quantity: 1 });
        }
      }
      return next;
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#241A14]">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <main>
        <Hero onOpenQuiz={() => setIsQuizOpen(true)} />
        <BestSellers onAddToBag={(product) => addProductsToBag([product])} />
        <TrustSection />
        <ResultsSection />
        <ReviewsSection />
        <HowToOrder />
        <FaqSection onOpenQuiz={() => setIsQuizOpen(true)} />
        <EmailCapture
          promoUnlocked={promoUnlocked}
          onUnlockPromo={() => setPromoUnlocked(true)}
        />
        <FinalCta />
      </main>
      <Footer />

      <StickyMobileCta
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        promoUnlocked={promoUnlocked}
      />

      <SkinQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddProducts={addProductsToBag}
      />
    </div>
  );
}
