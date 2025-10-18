import axios from "axios";
/* import SetProducts from "@/components/set-products"; */
import ProductCard from "@/components/product-card";
import { adminDb } from "@/lib/firebase/nodeApp";

export default async function Products() {

  /* const res = await axios.get(`/api/products`);
  const products = res.data; */

  const snapshot = await adminDb.collection("products").get();
  const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))

  return (
    <>
      {/* <SetProducts /> */}
      <section className="bg-blue-100">
        <div className="container mx-auto px-3 py-8">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            Ürünler
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product: any) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
