'use server';
 
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { z } from 'zod';
import { redirect } from 'next/navigation';

const LoginSchema = z.object({
  email: z.string().email("Geçerli bir e-posta girin."),
  password: z.string().min(6, "Şifre en az 6 karakter olmalı."),
});
 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  const data = {
    email: formData.get('email'),
    password: formData.get('password'),
  };
  const parsedData = LoginSchema.safeParse(data);
  if (!parsedData.success) {
    return parsedData.error.issues[0].message;
  }

  try {
    const { email, password } = parsedData.data;
    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
      callbackUrl: formData.get('callbackUrl') || '/profile',
    });
    if (res) {
      redirect(formData.get('callbackUrl')?.toString() || '/profile');
    }
    return undefined;
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Lütfen bilgileriniz kontrol ediniz.';
        default:
          return 'Bir şeyler yanlış gitti. Lütfen tekrar deneyin.';
      }
    }
    throw error;
  }
}