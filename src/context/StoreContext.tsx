import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, OrderRecord, Product } from '../types/store';
import { TRANSLATIONS } from '../data/i18n';

interface CheckoutPayload {
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

interface StoreContextValue {
  lang: 'vi' | 'en';
  toggleLang: () => void;
  cart: CartItem[];
  totalCartCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  promoCode: string;
  promoApplied: boolean;
  applyPromoCode: (code: string) => boolean;
  addToCart: (product: Product, colorName?: string, size?: string, quantity?: number) => void;
  updateQuantity: (productId: string, colorName: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, colorName: string, size: string) => void;
  clearCart: () => void;
  orders: OrderRecord[];
  placeOrder: (payload: CheckoutPayload) => OrderRecord;
  memberPoints: number;
  redeemPoints: (points: number) => boolean;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  isLoginOpen: boolean;
  setIsLoginOpen: (open: boolean) => void;
  userPhone: string | null;
  loginUser: (phone: string) => void;
  logoutUser: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const INITIAL_CART: CartItem[] = [
  {
    productId: 'day-nit-y2k-khoa-kim-loai',
    name: 'Dây Nịt Y2K Khóa Kim Loại',
    image: '/assets/belt.png',
    price: 320000,
    colorName: 'Đen Bạc',
    size: 'Freesize',
    quantity: 1,
  },
  {
    productId: 'non-luoi-trai-washed-star',
    name: 'Nón Lưỡi Trai Washed Star',
    image: '/assets/cap.png',
    price: 250000,
    colorName: 'Xám Khói',
    size: 'Freesize',
    quantity: 1,
  },
  {
    productId: 'khan-choang-len-caro-tim',
    name: 'Khăn Choàng Len Caro Tím',
    image: '/assets/scarf.png',
    price: 290000,
    colorName: 'Tím Pastel',
    size: 'Freesize',
    quantity: 1,
  },
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    orderId: '#PK-6545',
    createdAt: '05/12/2026',
    customerName: 'Đinh Thành Trung',
    phone: '0903 456 789',
    address: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
    paymentMethod: 'COD (Thanh toán khi nhận hàng)',
    items: [INITIAL_CART[0], INITIAL_CART[1]],
    subtotal: 570000,
    discount: 114000,
    shippingFee: 0,
    total: 456000,
    status: 'Đang giao hàng (Tài xế đang trên đường đến bạn)',
    eta: 'Dự kiến giao hôm nay trước 18:00',
  },
  {
    orderId: '#PK-8821',
    createdAt: '02/12/2026',
    customerName: 'Đinh Thành Trung',
    phone: '0903 456 789',
    address: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
    paymentMethod: 'Chuyển khoản VietQR',
    items: [
      {
        productId: 'dong-ho-chrono-matte-black',
        name: 'Đồng Hồ Chrono Matte Black',
        image: '/assets/watch.png',
        price: 1290000,
        colorName: 'Matte Black',
        size: '40mm',
        quantity: 1,
      },
    ],
    subtotal: 1290000,
    discount: 258000,
    shippingFee: 0,
    total: 1032000,
    status: 'Đã đóng gói tại kho TP.HCM',
    eta: 'Dự kiến giao trong 1–2 ngày tới',
  },
];

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<'vi' | 'en'>(() =>
    loadStorage<'vi' | 'en'>('velo_lang', 'vi'),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStorage('velo_cart', INITIAL_CART),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadStorage('velo_orders', INITIAL_ORDERS),
  );
  const [memberPoints, setMemberPoints] = useState<number>(() =>
    loadStorage('velo_points', 350),
  );
  const [userPhone, setUserPhone] = useState<string | null>(() =>
    loadStorage('velo_user_phone', null),
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [promoCode, setPromoCode] = useState('GENZ20');
  const [promoApplied, setPromoApplied] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('velo_lang', JSON.stringify(lang));
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  useEffect(() => {
    try {
      localStorage.setItem('velo_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('velo_orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('velo_points', JSON.stringify(memberPoints));
    } catch {
      // ignore
    }
  }, [memberPoints]);

  useEffect(() => {
    try {
      localStorage.setItem('velo_user_phone', JSON.stringify(userPhone));
    } catch {
      // ignore
    }
  }, [userPhone]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (
    product: Product,
    colorName?: string,
    size?: string,
    quantity = 1,
  ) => {
    const t = TRANSLATIONS[lang].toast;
    const selectedColor = colorName || product.colors[0]?.name || t.defaultColor;
    const selectedSize = size || product.sizes[0] || 'Freesize';
    const matchedSwatch = product.colors.find((c) => c.name === selectedColor);
    const variantImage = matchedSwatch?.image || product.image;
    const cleanName = product.name.replace(/\.(Freesize|40mm|38mm)$/, '');

    setCart((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === product.id &&
          i.colorName === selectedColor &&
          i.size === selectedSize,
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: cleanName,
          image: variantImage,
          price: product.price,
          colorName: selectedColor,
          size: selectedSize,
          quantity,
        },
      ];
    });
    showToast(`${TRANSLATIONS[lang].toast.addedToCartPrefix}${cleanName}${TRANSLATIONS[lang].toast.addedToCartSuffix}`);
  };

  const updateQuantity = (
    productId: string,
    colorName: string,
    size: string,
    delta: number,
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.productId === productId &&
            item.colorName === colorName &&
            item.size === size
          ) {
            return { ...item, quantity: Math.max(0, item.quantity + delta) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (productId: string, colorName: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.colorName === colorName &&
            item.size === size
          ),
      ),
    );
  };

  const clearCart = () => setCart([]);

  const placeOrder = (payload: CheckoutPayload): OrderRecord => {
    const t = TRANSLATIONS[lang].toast;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newOrder: OrderRecord = {
      orderId: `#PK-${randomCode}`,
      createdAt: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN'),
      customerName: payload.customerName,
      phone: payload.phone,
      address: payload.address,
      paymentMethod: payload.paymentMethod,
      items: [...cart],
      subtotal: payload.subtotal,
      discount: payload.discount,
      shippingFee: payload.shippingFee,
      total: payload.total,
      status: t.confirmedStatus,
      eta: t.confirmedEta,
    };
    setOrders((prev) => [newOrder, ...prev]);
    const earned = Math.max(10, Math.floor(payload.total / 10000));
    setMemberPoints((prev) => prev + earned);
    setCart([]);
    showToast(`${t.orderPlacedPrefix}${newOrder.orderId}${t.orderPlacedMid}${earned} ${t.orderPlacedSuffix}`);
    return newOrder;
  };

  const redeemPoints = (points: number): boolean => {
    const t = TRANSLATIONS[lang].toast;
    if (memberPoints < points) {
      showToast(t.notEnoughPoints);
      return false;
    }
    setMemberPoints((prev) => prev - points);
    showToast(`${t.redeemSuccessPrefix}${points}${t.redeemSuccessMid}GENZ20${t.redeemSuccessSuffix}`);
    return true;
  };

  const applyPromoCode = (code: string): boolean => {
    const t = TRANSLATIONS[lang].toast;
    const normalized = code.trim().toUpperCase();
    if (normalized === 'GENZ20') {
      setPromoCode('GENZ20');
      setPromoApplied(true);
      showToast(t.promoApplied);
      return true;
    }
    setPromoApplied(false);
    setPromoCode(normalized);
    showToast(t.promoInvalid);
    return false;
  };

  const loginUser = (phone: string) => {
    const t = TRANSLATIONS[lang].toast;
    setUserPhone(phone);
    setIsLoginOpen(false);
    showToast(`${t.loginSuccessPrefix}${phone}${t.loginSuccessSuffix}`);
  };

  const logoutUser = () => {
    setUserPhone(null);
    showToast(TRANSLATIONS[lang].toast.loggedOut);
  };

  return (
    <StoreContext.Provider
      value={{
        lang,
        toggleLang,
        cart,
        totalCartCount,
        searchQuery,
        setSearchQuery,
        promoCode,
        promoApplied,
        applyPromoCode,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        orders,
        placeOrder,
        memberPoints,
        redeemPoints,
        isChatOpen,
        setIsChatOpen,
        isLoginOpen,
        setIsLoginOpen,
        userPhone,
        loginUser,
        logoutUser,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
