import AddToCartButton from "@/components/add-to-cart-button";
import WishlistButton from "@/components/wishlist-button";
import axios from "axios";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import { adminDb } from "@/lib/firebase/nodeApp";

export default async function Products({ params }: { params: { id: string } }) {
  const { id: paramsId } = await params;
  if (paramsId === undefined) {
    notFound();
  }

  try {
    /* const res = await axios.get(`/api/products/${paramsId}`);
    const product = res.data; */
    const doc = await adminDb.collection("products").doc(paramsId).get();
    const product = { 
      id: doc.id,
      image: doc.data()?.image,
      name: doc.data()?.name,
      price: doc.data()?.price,
      description: doc.data()?.description,
    }
    return (
      <>
        <section className="">
          <div className="container mx-auto px-3 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={500}
                className="object-contain w-full h-[500px]"
              />
              <div className="flex-1">
                <div className="flex-1">
                  <div className="text-lg font-semibold mt-3 text-gray-800 flex items-start">
                    <div>{product.name}</div>
                    <div className="inline-flex w-8 h-8 rounded-full border border-gray-60 items-center justify-center bg-white cursor-pointer">
                      <Heart size={20} />
                    </div>
                  </div>
                  <div className="text-blue-600 font-bold text-xl mt-2">
                    {product.price} ₺
                  </div>
                  <div className="text-md mt-3 text-gray-800">
                    {product.description}
                  </div>
                </div>
                <div className="mt-5">
                  <AddToCartButton productId={product.id} />
                </div>
                <WishlistButton productId={product.id} />
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } catch (error) {
    console.error(error);
    notFound();
  }
}
 