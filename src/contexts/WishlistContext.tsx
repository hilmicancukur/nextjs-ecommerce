import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface WishlistContextType  {
  wishlistItems: string[];
  addWishlist: (id: string) => void;
  removeWishlist: (id: string) => void;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);
const COOKIE_NAME = "wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${COOKIE_NAME}=`));
    
    if (cookie) {
      const value = decodeURIComponent(cookie.split("=")[1]);
      const parsedCart = JSON.parse(value);
      if (Array.isArray(parsedCart)) {
        setWishlistItems(parsedCart);
      }
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    const encoded = encodeURIComponent(JSON.stringify(wishlistItems));
    document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=604800; SameSite=Lax`;
  }, [wishlistItems, isInitialized]);

  const addWishlist = (id: string) => {
    setWishlistItems((prevItems) => {
      const existingItem = prevItems.find(item => item === id);
      if (existingItem) {
        return [...prevItems];
      }
      return [...prevItems, id];
    });
  };

  const removeWishlist = (id: string) => {
    setWishlistItems((prevItems) => 
      prevItems.filter((item) => item !== id)
    );
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider 
      value={{
        wishlistItems,
        addWishlist,
        removeWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}