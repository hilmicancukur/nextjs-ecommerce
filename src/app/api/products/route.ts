import { adminDb } from "@/lib/firebase/nodeApp";
import { CollectionReference, DocumentData, Query } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  let queryRef: CollectionReference<DocumentData> | Query<DocumentData> = adminDb.collection("products");

  const limit = request.nextUrl.searchParams.get("limit");
  if (limit) {
    queryRef = queryRef.limit(parseInt(limit, 10))
  }

  const snapshot = await queryRef.get();
  const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  console.log(products);
  return NextResponse.json(products);
}