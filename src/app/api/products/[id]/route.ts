import { adminDb } from "@/lib/firebase/nodeApp";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	console.log("Fetching product with ID:", id);
	try {
    const doc = await adminDb.collection("products").doc(id).get();
    if (!doc.exists) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    return NextResponse.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}