import axios from "axios";
import { auth } from "@/auth";
import ProductCard from "@/components/product-card";

export default async function Wishlist() {
  const session = await auth();

  const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/wishlist?uid=${session?.user?.uid}`);
  const products = res.data;

  return (
    <section className="bg-blue-100">
      <div className="container mx-auto px-3 py-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
          Favoriler
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product: any) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
