import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {SHOP_PRODUCTS, type ShopProduct} from '../data/shopData';

export interface CartItem {
  product: ShopProduct;
  quantity: number;
}

export interface AppliedPromo {
  code: string;
  rate: number;
  label: string;
}

interface SalonContextValue {
  cart: CartItem[];
  wishlistIds: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  quickViewProduct: ShopProduct | null;
  appliedPromo: AppliedPromo | null;
  toastMessage: string | null;
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  estimatedTax: number;
  orderTotal: number;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsAccountOpen: (open: boolean) => void;
  setQuickViewProduct: (product: ShopProduct | null) => void;
  addToCart: (product: ShopProduct, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => Promise<{ok: boolean; message: string}>;
  removePromoCode: () => void;
  showToast: (message: string) => void;
}

const SalonContext = createContext<SalonContextValue | null>(null);

const CART_STORAGE_KEY = 'elora_cart_v1';
const WISHLIST_STORAGE_KEY = 'elora_wishlist_v1';
const PROMO_STORAGE_KEY = 'elora_promo_v1';

interface StoredCartRow {
  productId: string;
  quantity: number;
}

export function SalonProvider({children}: {children: React.ReactNode}) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const rows = JSON.parse(raw) as StoredCartRow[];
      return rows
        .map((row) => {
          const product = SHOP_PRODUCTS.find((p) => p.id === row.productId);
          if (!product) return null;
          return {product, quantity: Math.max(1, Number(row.quantity) || 1)};
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [appliedPromo, setAppliedPromo] = useState<AppliedPromo | null>(() => {
    try {
      const raw = localStorage.getItem(PROMO_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AppliedPromo) : null;
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const rows: StoredCartRow[] = cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rows));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      if (appliedPromo) {
        localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [appliedPromo]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (product: ShopProduct, quantity = 1, openDrawer = true) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? {...item, quantity: item.quantity + Math.max(1, quantity)}
              : item,
          );
        }
        return [...prev, {product, quantity: Math.max(1, quantity)}];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`${product.name} added to your shopping bag.`);
      }
    },
    [showToast],
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? {...item, quantity} : item)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? 'Removed from your saved wishlist.' : 'Saved to your wishlist.');
        return next;
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const applyPromoCode = useCallback(async (code: string) => {
    const trimmed = code.trim();
    if (!trimmed) {
      return {ok: false, message: 'Please enter a discount code.'};
    }
    try {
      const res = await fetch('/api/promo/validate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({code: trimmed}),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        return {ok: false, message: data.error || 'Invalid discount code.'};
      }
      setAppliedPromo(data.promo);
      return {ok: true, message: `${data.promo.label} applied.`};
    } catch {
      return {ok: false, message: 'Unable to verify discount code right now.'};
    }
  }, []);

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo || subtotal <= 0) return 0;
    return Number((subtotal * appliedPromo.rate).toFixed(2));
  }, [appliedPromo, subtotal]);

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee = discountedSubtotal === 0 || discountedSubtotal >= 150 ? 0 : 12;
  const estimatedTax = Number((discountedSubtotal * 0.095).toFixed(2));
  const orderTotal = Number((discountedSubtotal + shippingFee + estimatedTax).toFixed(2));

  const value: SalonContextValue = {
    cart,
    wishlistIds,
    isCartOpen,
    isSearchOpen,
    isAccountOpen,
    quickViewProduct,
    appliedPromo,
    toastMessage,
    cartCount,
    subtotal,
    discountAmount,
    shippingFee,
    estimatedTax,
    orderTotal,
    setIsCartOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    setQuickViewProduct,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    applyPromoCode,
    removePromoCode,
    showToast,
  };

  return <SalonContext.Provider value={value}>{children}</SalonContext.Provider>;
}

export function useSalon(): SalonContextValue {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used inside SalonProvider');
  }
  return ctx;
}
