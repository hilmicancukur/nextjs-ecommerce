"use client"
import { signOut, getAuth } from "firebase/auth";
import { firebaseAuth } from "@/lib/firebase/clientApp";
export default function FirebaseSignOutButton() {
  return <button onClick={async () => await signOut(firebaseAuth)}>Firebasesignout</button>;
}