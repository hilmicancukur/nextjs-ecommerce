import { adminDb } from "@/lib/firebase/nodeApp";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const uid = request.nextUrl.searchParams.get("uid");
  console.log('here3',request.cookies,uid === undefined);
  let cartItems: any[] = [];
  if (!uid) {
    const cartCookie = request.cookies.get('shopping_cart');
    console.log('here2',request.cookies, cartCookie);
    if (!cartCookie) {
      return NextResponse.json([]);
    }
    cartItems = JSON.parse(decodeURIComponent(cartCookie.value));
  } else {
    const snapshot = await adminDb.collection("users").doc(uid).collection("cart").get();
    cartItems = snapshot.docs.map(doc => ({
      id: doc.id,
      quantity: doc.data().quantity,
    }));
  }
  console.log('cartItems: ', cartItems);
  if (cartItems.length === 0) {
    return NextResponse.json([]);
  }
  const productIds = cartItems.map(item => item.id);

  const cartItemsSnapshot = await adminDb.collection("products").where('__name__', 'in', productIds).get();

  const cartItemsWithDetails = cartItemsSnapshot.docs.map(doc => {
    const cartItem = cartItems.find(item => item.id === doc.id);
    return {
      id: doc.id,
      ...doc.data(),
      quantity: cartItem?.quantity || 0,
    };
  });
  console.log('cartItemsWithDetails: ', cartItemsWithDetails);

  return NextResponse.json(cartItemsWithDetails);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const docRef = await adminDb
      .collection("users")
      .doc(data.uid)
      .collection("cart")
      .doc(data.productId)
      .set({
        quantity: data.quantity,
      });
    console.log(docRef);
    return NextResponse.json('added', { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const data = await request.json();
    await adminDb
      .collection("users")
      .doc(data.uid)
      .collection("cart")
      .doc(data.productId)
      .delete();
    return NextResponse.json('deleted', { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}