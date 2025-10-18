"use client";
import { useCart } from "@/contexts/CartContext";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useState } from "react";

export default function AddToCartButton(props: { productId: string }) {
  const { productId } = props;
  const { data: session } = useSession();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const increase = () => setQuantity((prev) => prev + 1);
  const decrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  const handleAddToCart = async () => {
    addToCart(productId, quantity);
    if (!session?.user?.uid) {
      alert("Önce giriş yapmalısınız.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/cart`, {
        uid: session.user.uid,
        productId,
        quantity,
      });
      console.log("Added to cart:", res.data);
    } catch (error) {
      console.error("Failed to add to cart", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="flex items-center space-x-2">
        <div className="flex items-center border rounded">
          <button
            onClick={decrease}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
          >
            -
          </button>
          <span className="px-4">{quantity}</span>
          <button
            onClick={increase}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={loading}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          {loading ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </>
  );
}