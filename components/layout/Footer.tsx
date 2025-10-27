import Link from 'next/link';
import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border/30 mt-20 sm:mt-32 lg:mt-40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-12 sm:gap-16 mb-12 sm:mb-16">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block mb-8">
              <span className="text-xl font-serif font-light tracking-[0.2em]">
                NOLANI
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-sm">
              Heaven&apos;s treasures from Africa. Ethically sourced gemstones celebrating the continent&apos;s natural beauty.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="transition-opacity duration-500 hover:opacity-50">
                <Instagram className="w-4 h-4 stroke-[1.5]" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-light tracking-[0.15em] uppercase mb-6">Navigate</h4>
            <ul className="space-y-4">
              <li><Link href="/shop" className="text-sm text-muted-foreground transition-opacity duration-500 hover:opacity-50">Collection</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground transition-opacity duration-500 hover:opacity-50">About</Link></li>
              <li><Link href="/journal" className="text-sm text-muted-foreground transition-opacity duration-500 hover:opacity-50">Journal</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground transition-opacity duration-500 hover:opacity-50">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-light tracking-[0.15em] uppercase mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm text-muted-foreground transition-opacity duration-500 hover:opacity-50">Authenticity</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground transition-opacity duration-500 hover:opacity-50">Shipping</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground transition-opacity duration-500 hover:opacity-50">Care Guide</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-light tracking-[0.15em] uppercase mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-sm text-muted-foreground">Nairobi, Kenya</li>
              <li className="text-sm text-muted-foreground">hello@nolanigems.com</li>
              <li className="text-sm text-muted-foreground">+254 700 000 000</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 sm:pt-12 border-t border-border/30">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-center sm:text-left">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Nolani. All rights reserved.
            </p>
            <div className="flex space-x-6 sm:space-x-8">
              <Link href="#" className="text-xs text-muted-foreground transition-opacity duration-500 hover:opacity-50">
                Privacy
              </Link>
              <Link href="#" className="text-xs text-muted-foreground transition-opacity duration-500 hover:opacity-50">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
