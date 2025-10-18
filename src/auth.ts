import { signInWithEmailAndPassword } from "firebase/auth";
import NextAuth from "next-auth"
import CredentialsProvider  from 'next-auth/providers/credentials';
import { db, firebaseAuth } from "@/lib/firebase/clientApp";
import { cookies } from "next/headers";
import { collection, doc, getDoc, getDocs, setDoc, updateDoc } from "firebase/firestore";

declare module "next-auth" {
  interface User {
    uid: string;
    email?: string | null;
    wishlists?: string[];
    cart?: { id: string; quantity: number }[];
  }
  interface Session {
    user: User;
  }
}
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: "Email", type: "text", placeholder: "Email" },
        password: { label: "Password", type: "password", placeholder: "Password" }
      },
      async authorize(credentials) {
        try {
          const { email, password } = credentials;
          const res = await signInWithEmailAndPassword(
            firebaseAuth,
            String(email),
            String(password)
          );
          const user = res.user;
          if (user) {
            const cookiesStore = await cookies();
            const cartCookie = cookiesStore.get('shopping_cart');
            console.log('cartItems in auth: ', cartCookie);
            if (cartCookie) {
              const cartItems = JSON.parse(decodeURIComponent(cartCookie.value));
              /* const batch = adminDb.batch();
              const userCartRef = adminDb.collection("users").doc(user.uid).collection("cart");
              console.log('userCartRef: ', userCartRef);
              cartItems.forEach((item: { id: string; quantity: number }) => {
                const itemRef = userCartRef.doc(item.id);
                batch.set(itemRef, {
                  quantity: item.quantity
                });
              });
              await batch.commit();
              await adminDb.collection("users").doc(user.uid).collection("cart").get().then(async (snapshot) => {
                const firebaseCartItems = snapshot.docs.map(doc => ({
                  id: doc.id,
                  ...doc.data(),
                }));  
                cookiesStore.set({
                  name: 'shopping_cart',
                  value: encodeURIComponent(JSON.stringify(firebaseCartItems)),
                });
              }); */
              console.log('Merging cart items for user: ', user.uid);
              const userCartRef = collection(db, "users", user.uid, "cart");
              for (const item of cartItems) {
                const itemRef = doc(userCartRef, item.id);
                const docSnap = await getDoc(itemRef);
                console.log('here: ', docSnap);
                if (docSnap.exists()) {
                  await updateDoc(itemRef, {
                    quantity: (docSnap.data().quantity || 0) + item.quantity,
                  });
                } else {
                  await setDoc(itemRef, { quantity: item.quantity });
                }
              }
              const snapshot = await getDocs(userCartRef);
              const firebaseCartItems = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
              }));
              console.log('firebaseCartItems: ', firebaseCartItems);
              cookiesStore.set({
                name: 'shopping_cart',
                value: JSON.stringify(firebaseCartItems),
                path: '/'
              });
            }
            const userSnap = await getDoc(doc(db, "users", user.uid));
            const wishlistItems = userSnap.data()?.wishlist || []
            cookiesStore.set({
              name: 'wishlist',
              value: JSON.stringify(wishlistItems),
              path: '/'
            });
            return {
              uid: user.uid,
              email: user.email,
            };
          }
        } catch (error) {
          console.error('Error during Firebase sign-in:', error);
        }
        return null;
      }
    })
  ],
  pages: {
    signIn: '/login',
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.uid = user.uid;
        token.email = user.email;
      }
      return token
    },
    session({ session, token }) {
      session.user.uid = String(token.uid);
      session.user.email = String(token.email);
      return session
    },
  },
})