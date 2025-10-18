"use client";
import { useWishlist } from "@/contexts/WishlistContext";
import axios from "axios";
import { Heart } from "lucide-react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

export default function WishlistButton(props: { productId: string }) {
  const { productId } = props;
  const { data: session } = useSession();
  const { addWishlist, removeWishlist } = useWishlist();
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    const wishlistCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`wishlist=`));
    
    if (wishlistCookie) {
      const value = decodeURIComponent(wishlistCookie.split("=")[1]);
      setWishlist(JSON.parse(value));
    }
  }, []);

  useEffect(() => {
    setIsInWishlist(wishlist.some(id => id === productId));
    console.log(wishlist);
  }, [wishlist]);

  const handleWishlistButton = (productId: string) => {
    if (!session?.user?.uid) {
      redirect("/login");
      return;
    }
    isInWishlist ? removeToWishlist(productId) : addToWishlist(productId);
  }

  const addToWishlist = async (productId: string) => {
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/wishlist`, {
        uid: session?.user?.uid,
        productId: productId,
      });
      addWishlist(productId);
      console.log("New wishlist created:", res.data);
    } catch (error) {
      console.error("Failed to add to wishlist", error);
    }
  };
  const removeToWishlist = async (productId: string) => {
    try {
      const res = await axios.delete(`${process.env.NEXT_PUBLIC_BASE_URL}/api/wishlist`, {
        data: {
          uid: session?.user?.uid,
          productId: productId,
        },
      });
      removeWishlist(productId);
      console.log("New order created:", res.data);
    } catch (error) {
      console.error("Failed to add to wishlist", error);
    }
  };

  return (
    <>
      <button onClick={() => handleWishlistButton(productId)} className="inline-flex w-8 h-8 rounded-full border border-gray-60 items-center justify-center absolute top-1.5 right-1.5 bg-white cursor-pointer">
        <Heart fill={isInWishlist ? '#f56565' : '#ffffff'} size={20} />
      </button>
    </>
  );
}