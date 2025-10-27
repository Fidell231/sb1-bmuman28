'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const navLinks = [
    { href: '/shop', label: 'Collection' },
    { href: '/about', label: 'About' },
    { href: '/journal', label: 'Journal' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md transition-all duration-500">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        <div className="flex justify-between items-center h-24">
          <Link href="/" className="group">
            <span className="text-xl font-serif font-light tracking-[0.2em] transition-opacity duration-500 group-hover:opacity-60">
              NOLANI
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-light tracking-[0.15em] uppercase transition-opacity duration-500 hover:opacity-50"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button className="transition-opacity duration-500 hover:opacity-50">
              <User className="w-4 h-4 stroke-[1.5]" />
            </button>
            <Link href="/cart" className="relative transition-opacity duration-500 hover:opacity-50">
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-foreground text-background text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 transition-opacity duration-500 hover:opacity-50"
          >
            {isOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md">
          <div className="px-8 py-12 space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-light tracking-[0.15em] uppercase transition-opacity duration-500 hover:opacity-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center space-x-8 pt-8 border-t border-border/30">
              <button className="transition-opacity duration-500 hover:opacity-50">
                <User className="w-4 h-4 stroke-[1.5]" />
              </button>
              <Link href="/cart" className="relative transition-opacity duration-500 hover:opacity-50">
                <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-foreground text-background text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
