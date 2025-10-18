'use client';

import { useCart } from '@/contexts/CartContext';
import Link from 'next/link';
import { ShoppingCart, Heart, User, Package } from 'lucide-react';

export default function Navbar() {
  const { getTotalItems } = useCart();

  return (
    <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-3">
        <nav className="flex justify-between items-center min-h-16">
          <Link href="/" className="flex items-center">
            <div className="text-lg md:text-2xl font-bold bg-gradient-to-r from-black to-blue-600 bg-clip-text text-transparent">
              nextjs-ecommerce
            </div>
          </Link>
          
          <div className="flex items-center gap-4 md:gap-6">
            <Link 
              href="/products" 
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              <Package size={20} />
              <span className="hidden md:inline-flex">Ürünler</span>
            </Link>
            
            <Link 
              href="/wishlist" 
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              <Heart size={20} />
              <span className="hidden md:inline-flex">Favoriler</span>
            </Link>
            
            <Link 
              href="/profile" 
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              <User size={20} />
              <span className="hidden md:inline-flex">Profil</span>
            </Link>
            
            <Link 
              href="/cart" 
              className="relative flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
              <div className="relative">
                <ShoppingCart size={20} />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shadow-lg">
                    {getTotalItems()}
                  </span>
                )}
              </div>
              <span className="hidden md:inline-flex">Sepet</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}