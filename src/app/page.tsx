
import Image from "next/image";
import axios from "axios";
import ProductCard from "@/components/product-card";
import { adminDb } from "@/lib/firebase/nodeApp";

export default async function Home() {
  /* const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products?limit=6`)
  const {data: products } = res; */
  const productsSnapshot = await adminDb
    .collection("products")
    .limit(6)
    .get();
  const products = productsSnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  return (
    <>
      <section>
        <div className="container mx-auto px-3 py-8">
          <div className="relative overflow-hidden rounded-2xl shadow-md">
            <Image
              /* src="https://img.freepik.com/free-vector/online-shopping-landing-page_33099-1725.jpg" */
              src="https://img.freepik.com/free-photo/online-shopping-concept_23-2151896833.jpg"
              alt="Hoş geldiniz"
              width={1200}
              height={400}
              className="w-full h-[400px] md:h-auto md:max-h-[500px] object-cover rounded-2xl"
              priority
            />
          </div>
        </div>
      </section>
      <section className="mt-6 bg-blue-100">
        <div className="container mx-auto px-3 py-8">
          <div className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            Öne Çıkan Ürünler
          </div>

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
