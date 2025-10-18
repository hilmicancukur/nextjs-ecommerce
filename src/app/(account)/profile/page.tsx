import axios from "axios";
import { auth } from "@/auth";
import SignOutButton from "@/components/sign-out-button";

export default async function Profile() {
  const session = await auth();

  const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/orders?uid=${session?.user?.uid}`);
  const orders = res.data;

  return (
    <div>
      profile
      <SignOutButton />
      <h1>Orders</h1>
      <ul>
        {orders.map((order: any) => {
          const dateObj = new Date(order.date._seconds * 1000)
          const formattedDate = dateObj.toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
          return (
            <li key={order.id}>
              {formattedDate} - ${order.total}
              <ul>
                {order.items.map((item: any) => (
                  <li key={item.id}>
                    {item.qty} / {item.title} - ${item.price * item.qty} - 
                    <img src={item.image} alt={item.title} width={50} />
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </div>
  );
}