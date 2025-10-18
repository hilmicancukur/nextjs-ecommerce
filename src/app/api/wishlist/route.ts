import { adminDb } from "@/lib/firebase/nodeApp";
import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const uid = request.nextUrl.searchParams.get("uid");
  if (!uid) {
    return NextResponse.json({ error: "Missing UID" }, { status: 400 });
  }
  const userDoc = await adminDb.collection("users").doc(uid).get();
  const wishlist: string[] = userDoc.data()?.wishlist || [];
  const snapshot = await adminDb.collection("products").where('__name__', 'in', wishlist).get();
  const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  console.log(products);
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const docRef = await adminDb.collection("users").doc(data.uid).update({
      wishlist: FieldValue.arrayUnion(data.productId)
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
    const docRef = await adminDb.collection("users").doc(data.uid).update({
      wishlist: FieldValue.arrayRemove(data.productId)
    });
    console.log(docRef);
    return NextResponse.json('deleted', { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}