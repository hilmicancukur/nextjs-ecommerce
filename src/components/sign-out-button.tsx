"use client"
import { signOut } from "next-auth/react"
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
 
export default function SignOutButton() {
  const { clearCart } = useCart();
  const { clearWishlist } = useWishlist();
  
  const handleSignOut = async () => {
    signOut({ callbackUrl: '/' });
    clearCart();
    clearWishlist();
  };
  return <button onClick={() => handleSignOut()}>Sign Out</button>
}