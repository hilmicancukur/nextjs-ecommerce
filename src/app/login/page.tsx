"use client"

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';

export default function Login() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );
  return (
    <form action={formAction}>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <input type="email" name="email" placeholder="Email" required />
      <input type="password" name="password" placeholder="Password" required />
      <button type="submit" disabled={isPending}>Login</button>
    </form>
  );
}
