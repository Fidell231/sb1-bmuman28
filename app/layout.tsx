import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CartProvider } from '@/lib/cart-context';

export const metadata: Metadata = {
  title: 'Nolani Gems - Where Earth Meets Elegance | Premium African Gemstones',
  description: 'Discover Africa\'s finest gemstones. Specializing in Tsavorite and rare East African gems from Kenya, Tanzania, and beyond. Ethically sourced luxury.',
  keywords: 'Tsavorite, African gemstones, luxury gems, Kenya gemstones, Tanzania gemstones, Tanzanite, Ruby, ethical gemstones',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#FFFFFF',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Nolani Gems - Where Earth Meets Elegance',
    description: 'Discover Africa\'s finest gemstones. Ethically sourced luxury from Kenya and Tanzania.',
    siteName: 'Nolani Gems',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.pexels.com" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
      </head>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-grow pt-20 sm:pt-24">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
