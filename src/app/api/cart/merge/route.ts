import { adminDb } from "@/lib/firebase/nodeApp";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const cookieStore = request.headers;
    console.log('cookieStore: ', cookieStore);
    console.log('data: ', data);
    const cartCookie = cookieStore.get('shopping_cart');
    console.log('cartCookie: ', cartCookie);
    if (cartCookie) {
      const cartItems = JSON.parse(decodeURIComponent(cartCookie));
      if (!Array.isArray(cartItems)) {
        return NextResponse.json({ error: "Invalid cart data" }, { status: 400 });
      }
      const batch = adminDb.batch();
      const userCartRef = adminDb.collection("users").doc(data.uid).collection("cart");
      console.log('userCartRef: ', userCartRef);
      cartItems.forEach((item: { id: string; quantity: number }) => {
        const itemRef = userCartRef.doc(item.id);
        batch.set(itemRef, {
          quantity: item.quantity
        });
      });
      console.log('batch commit');
      await batch.commit();
    }
    const snapshot = await adminDb.collection("users").doc(data.uid).collection("cart").get();
    const firebaseCartItems = snapshot.docs.map(doc => ({
      id: doc.id,
      quantity: doc.data().quantity,
    }));
    (await cookies()).set({
      name: 'shopping_cart',
      value: encodeURIComponent(JSON.stringify(firebaseCartItems)),
    });
    console.log('firebaseCartItems: ', firebaseCartItems);
    return NextResponse.json(firebaseCartItems, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}