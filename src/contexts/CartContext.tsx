import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface CartItem {
  id: string;
  quantity: number;
}

interface CartContextType  {
  cartItems: CartItem[];
  addToCart: (id: string, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const COOKIE_NAME = "shopping_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${COOKIE_NAME}=`));
    
    if (cookie) {
      const value = decodeURIComponent(cookie.split("=")[1]);
      const parsedCart = JSON.parse(value);
      if (Array.isArray(parsedCart)) {
        setCartItems(parsedCart);
      }
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    console.log("Cart items updated:", cartItems, isInitialized);
    if (!isInitialized) return;
    const encoded = encodeURIComponent(JSON.stringify(cartItems));
    document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=604800; SameSite=Lax`;
  }, [cartItems, isInitialized]);

  const addToCart = (id: string, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item.id === id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { id, quantity }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems((prevItems) => 
      prevItems.filter((item) => item.id !== id)
    );
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id 
          ? { ...item, quantity } 
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider 
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}