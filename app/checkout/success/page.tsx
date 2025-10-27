'use client';

import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <Check className="w-10 h-10 text-green-600" />
        </div>

        <h1 className="text-4xl sm:text-5xl font-serif mb-6 font-light">Order Confirmed</h1>

        <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
          Thank you for your purchase from Nolani Gems.
        </p>

        <p className="text-muted-foreground mb-12 leading-relaxed">
          We&apos;ve received your order and will contact you shortly to confirm payment details and arrange secure delivery of your precious gemstones. A confirmation email has been sent to your inbox.
        </p>

        <div className="bg-muted/20 p-8 mb-12 text-left">
          <h2 className="font-serif text-xl mb-4 font-light">What&apos;s Next?</h2>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-foreground mt-0.5">1.</span>
              <span>Our team will reach out within 24 hours to finalize payment arrangements</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-foreground mt-0.5">2.</span>
              <span>Your gemstones will be carefully prepared and certified</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-foreground mt-0.5">3.</span>
              <span>Secure shipping with full insurance will be arranged</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-foreground mt-0.5">4.</span>
              <span>You&apos;ll receive tracking information for your delivery</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop">
            <button className="btn-primary inline-flex items-center gap-3">
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link href="/">
            <button className="btn-outline">
              Return Home
            </button>
          </Link>
        </div>

        <div className="mt-12 pt-12 border-t border-border/30">
          <p className="text-sm text-muted-foreground">
            Questions about your order? Contact us at{' '}
            <a href="mailto:hello@nolanigems.com" className="underline hover:text-foreground transition-colors">
              hello@nolanigems.com
            </a>
            {' '}or call{' '}
            <a href="tel:+254700000000" className="underline hover:text-foreground transition-colors">
              +254 700 000 000
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
