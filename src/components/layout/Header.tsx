
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, X, MapPin } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { clsx } from 'clsx';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'About', href: '/about' },
    { name: 'Location', href: '/location' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-skate-black/95 backdrop-blur-sm border-b border-skate-gray">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-skate-accent w-10 h-10 flex items-center justify-center -skew-x-12 group-hover:bg-white transition-colors">
            <span className="font-bold text-skate-black skew-x-12 text-xl">SM</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-none uppercase tracking-wider text-white">Skate Modish</span>
            <span className="text-[10px] text-skate-accent tracking-widest uppercase">Concept</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                "text-sm font-medium uppercase tracking-wide hover:text-skate-accent transition-colors",
                pathname === link.href ? "text-skate-accent" : "text-gray-300"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:bg-skate-gray rounded-full transition-colors group"
          >
            <ShoppingCart className="w-6 h-6 text-white group-hover:text-skate-accent transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-skate-accent text-skate-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white hover:text-skate-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-skate-black border-b border-skate-gray p-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                "text-lg font-medium uppercase tracking-wide py-2 border-b border-skate-gray/30 hover:text-skate-accent transition-colors",
                pathname === link.href ? "text-skate-accent" : "text-white"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
