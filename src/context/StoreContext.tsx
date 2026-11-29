import React, { createContext, useContext, useState } from 'react';
import { CartItem, Product } from '../types/store';

interface StoreContextValue {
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

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [searchQuery, setSearchQuery] = useState('');
  const [promoCode, setPromoCode] = useState('GENZ20');
  const [promoApplied, setPromoApplied] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [userPhone, setUserPhone] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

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
    const selectedColor = colorName || product.colors[0]?.name || 'Mặc định';
    const selectedSize = size || product.sizes[0] || 'Freesize';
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
          image: product.image,
          price: product.price,
          colorName: selectedColor,
          size: selectedSize,
          quantity,
        },
      ];
    });
    showToast(`Đã thêm "${cleanName}" vào giỏ hàng`);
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

  const applyPromoCode = (code: string): boolean => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'GENZ20') {
      setPromoCode('GENZ20');
      setPromoApplied(true);
      showToast('Áp dụng mã GENZ20 (-20%) thành công!');
      return true;
    }
    setPromoApplied(false);
    setPromoCode(normalized);
    showToast('Mã giảm giá không hợp lệ. Thử mã GENZ20 nhé!');
    return false;
  };

  const loginUser = (phone: string) => {
    setUserPhone(phone);
    setIsLoginOpen(false);
    showToast(`Đăng nhập thành công (${phone})`);
  };

  const logoutUser = () => {
    setUserPhone(null);
    showToast('Đã đăng xuất');
  };

  return (
    <StoreContext.Provider
      value={{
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
