'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, CreditCard, Truck, Shield } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  });

  const subtotal = getTotalPrice();
  const shipping = subtotal > 1000 ? 0 : 50;
  const tax = subtotal * 0.16;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      clearCart();
      router.push('/checkout/success');
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-muted-foreground stroke-[1]" />
          <h1 className="text-3xl font-serif mb-4 font-light">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Add items to your cart before proceeding to checkout.
          </p>
          <Link href="/shop">
            <button className="btn-primary">Explore Collection</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <Link href="/cart" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cart
        </Link>

        <h1 className="text-4xl sm:text-5xl font-serif mb-12 font-light">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-card border border-border/30 p-8">
                <h2 className="font-serif text-2xl mb-6 font-light">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-light mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-light mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-light mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-light mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border/30 p-8">
                <h2 className="font-serif text-2xl mb-6 font-light">Shipping Address</h2>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="address" className="block text-sm font-light mb-2">
                      Street Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="city" className="block text-sm font-light mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-light mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="postalCode" className="block text-sm font-light mb-2">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border/30 p-8">
                <h2 className="font-serif text-2xl mb-6 font-light">Payment Method</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 border border-border bg-muted/10">
                    <CreditCard className="w-5 h-5" />
                    <span className="font-light">Credit / Debit Card</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Payment processing will be handled securely. You will be contacted to complete the transaction.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full btn-primary text-base py-5"
              >
                {isProcessing ? 'Processing...' : `Place Order - $${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              </button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-muted/20 p-8 sticky top-32">
              <h2 className="font-serif text-2xl mb-8 font-light">Order Summary</h2>

              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-muted/30 flex-shrink-0 overflow-hidden">
                      <img
                        src={item.images && item.images.length > 0 ? item.images[0] : 'https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg?auto=compress&cs=tinysrgb&w=800'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <p className="font-light text-sm mb-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-light text-sm">${(item.price_usd * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-border/30">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-light">${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-light">${shipping.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (16%)</span>
                  <span className="font-light">${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="flex justify-between mb-8">
                <span className="font-serif text-xl font-light">Total</span>
                <span className="font-serif text-2xl font-light">${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>

              <div className="space-y-4 pt-6 border-t border-border/30">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">Secure checkout</p>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">Free shipping on orders over $1,000</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
