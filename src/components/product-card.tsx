import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import WishlistButton from "./wishlist-button";

export default function ProductCard({product}: any) {
  return(
    <div
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col"
    >
      <div className="relative">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.image}
            alt={product.name}
            width={250}
            height={250}
            className="object-contain w-full h-[350px]"
          />
        </Link>
        <WishlistButton productId={product.id} />
      </div>
      <div className="flex-1">
        <div className="text-md font-semibold mt-3 text-gray-800 text-center">
          <Link href={`/products/${product.id}`}>
            {product.name}
          </Link>
        </div>
      </div>
      <div className="flex items-end justify-between mt-6">
        <button className="border border-gray-600 text-black px-4 py-2 rounded-lg hover:bg-blue-700 hover:text-white hover:border-blue-700 transition cursor-pointer">
          <ShoppingCart size={20} />
        </button>
        <p className="text-blue-600 font-bold text-center text-xl">
          {product.price} ₺
        </p>
      </div>
    </div>
  )
}