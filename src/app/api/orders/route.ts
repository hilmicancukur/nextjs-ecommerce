import { adminDb } from "@/lib/firebase/nodeApp";
import { Timestamp } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const uid = request.nextUrl.searchParams.get("uid");
  if (!uid) {
    return NextResponse.json({ error: "Missing UID" }, { status: 400 });
  }
  const snapshot = await adminDb.collection("orders").where('uid', '==', uid).get();
  const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  console.log(products);
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
     const newOrder = {
      uid: data.uid,
      items: data.items.map((item: any) => ({
        id: item.id,
        qty: item.quantity,
        price: item.price,
        title: item.title,
        image: item.image,
      })),
      total: data.total,
      date: Timestamp.fromDate(new Date()),
    };
    const docRef = await adminDb.collection("orders").add(newOrder);
    return NextResponse.json({ id: docRef.id, ...newOrder }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}