
import axios from "axios";
import { auth } from "@/auth";
import RemoveFromCartButton from "@/components/remove-from-cart-button";

export default async function Cart() {
  const session = await auth();
  const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/cart?uid=${session?.user?.uid || ''}`);
  const carts = res.data;
  return (
    <div>
      <h1>My Cart</h1>
      <ol>
        {carts.map((c: any) => (
          <li key={c.id}>
            <div>
              Product ID: {c.id} - Quantity: {c.quantity} - Title: {c.name} - Price: ${c.price}
            </div>
            <img src={c.image} alt={c.name} width={50} />
            <br />
            <RemoveFromCartButton productId={c.id} />
            <hr />
          </li>
        ))}
      </ol>
    </div>
  );
}
