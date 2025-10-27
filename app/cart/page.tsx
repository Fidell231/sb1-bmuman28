'use client';

import { useCart } from '@/lib/cart-context';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-muted-foreground stroke-[1]" />
          <h1 className="text-3xl font-serif mb-4 font-light">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Discover our exquisite collection of African gemstones and start your journey.
          </p>
          <Link href="/shop">
            <button className="btn-primary inline-flex items-center gap-3">
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif mb-4 font-light">Shopping Cart</h1>
          <p className="text-muted-foreground">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-card border border-border/30 p-6 flex gap-6 transition-all duration-300 hover:shadow-sm"
              >
                <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-muted/30 overflow-hidden">
                  <img
                    src={item.images && item.images.length > 0 ? item.images[0] : 'https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-serif text-xl mb-1 font-light">{item.name}</h3>
                      <p className="text-xs text-muted-foreground tracking-[0.15em] uppercase">
                        {item.gemstone_type}
                      </p>
                      {item.carat_weight && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {item.carat_weight} ct
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors duration-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 border border-border">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-2 hover:bg-muted/30 transition-colors duration-300"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-light min-w-[2rem] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-2 hover:bg-muted/30 transition-colors duration-300"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-xl font-light">
                      ${(item.price_usd * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-muted/20 p-8 sticky top-32">
              <h2 className="font-serif text-2xl mb-8 font-light">Order Summary</h2>

              <div className="space-y-4 mb-8 pb-8 border-b border-border/30">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-light">${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-light">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-light">Calculated at checkout</span>
                </div>
              </div>

              <div className="flex justify-between mb-8 pb-8 border-b border-border/30">
                <span className="font-serif text-xl font-light">Total</span>
                <span className="font-serif text-2xl font-light">${totalPrice.toLocaleString()}</span>
              </div>

              <Link href="/checkout">
                <button className="w-full btn-primary mb-4">
                  Proceed to Checkout
                </button>
              </Link>

              <Link href="/shop">
                <button className="w-full btn-outline">
                  Continue Shopping
                </button>
              </Link>

              <div className="mt-8 pt-8 border-t border-border/30">
                <p className="text-xs text-muted-foreground text-center leading-relaxed">
                  All gemstones come with certificates of authenticity and are ethically sourced.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
