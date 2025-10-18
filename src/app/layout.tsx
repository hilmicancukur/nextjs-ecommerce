import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/assets/globals.css";
import { Providers } from "@/providers";
import Navbar from '@/components/navbar';
import Footer from '@/components/footer'


const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Next.js Ecommerce",
  description: "A simple ecommerce app built with Next.js and TypeScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} antialiased`}
      >
        <Providers>
          <Navbar />
          <main className="flex flex-col gap-[32px]">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
