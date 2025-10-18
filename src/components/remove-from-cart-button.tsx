"use client";

import axios from "axios";
import { useSession } from "next-auth/react";

export default function RemoveFromCartButton(props: { productId: string }) {
  const { productId } = props;
  const { data: session } = useSession();
  const removeFromCart = async () => {
    if (!session?.user?.uid) {
      alert("Önce giriş yapmalısınız.");
      return;
    }

    try {
      const res = await axios.delete(`${process.env.NEXT_PUBLIC_BASE_URL}/api/cart`, {
        data: {
          uid: session.user.uid,
          productId,
        },
      });
      console.log("Added to cart:", res.data);
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };
  return (
    <>
      <div className="flex items-center space-x-2">
        <button
          onClick={removeFromCart}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Remove from cart
        </button>
      </div>
    </>
  );
}