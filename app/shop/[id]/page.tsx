'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase, Gemstone } from '@/lib/supabase';
import { useCart } from '@/lib/cart-context';
import { ArrowLeft, ShoppingBag, MessageCircle, Shield, Award, MapPin, ChevronLeft, ChevronRight, Check } from 'lucide-react';

export default function GemstoneDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [gemstone, setGemstone] = useState<Gemstone | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currency, setCurrency] = useState<'USD' | 'KES'>('USD');
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    async function loadGemstone() {
      const { data, error } = await supabase
        .from('gemstones')
        .select('*')
        .eq('id', params.id)
        .maybeSingle();

      if (error) {
        console.error('Error fetching gemstone:', error);
      } else {
        setGemstone(data);
      }
      setLoading(false);
    }

    if (params.id) {
      loadGemstone();
    }
  }, [params.id]);


  const handleAddToCart = () => {
    if (gemstone) {
      addToCart(gemstone);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleWhatsAppInquiry = () => {
    const message = `Hello! I'm interested in ${gemstone?.name} (${gemstone?.carat_weight} ct) priced at $${gemstone?.price_usd}. Could you provide more information?`;
    const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const nextImage = () => {
    if (gemstone?.images) {
      setCurrentImageIndex((prev) => (prev + 1) % gemstone.images.length);
    }
  };

  const prevImage = () => {
    if (gemstone?.images) {
      setCurrentImageIndex((prev) => (prev - 1 + gemstone.images.length) % gemstone.images.length);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading gemstone details...</p>
        </div>
      </div>
    );
  }

  if (!gemstone) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-serif mb-4">Gemstone Not Found</h2>
          <p className="text-muted-foreground mb-8">The gemstone you&apos;re looking for doesn&apos;t exist or has been sold.</p>
          <Link href="/shop">
            <button className="btn-primary">
              <ArrowLeft className="inline-block mr-2 w-5 h-5" />
              Back to Collection
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const images = gemstone.images && gemstone.images.length > 0
    ? gemstone.images
    : ['https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg?auto=compress&cs=tinysrgb&w=800'];
  const price = currency === 'USD' ? gemstone.price_usd : (gemstone.price_kes || gemstone.price_usd * 130);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => router.back()}
          className="flex items-center text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4">
            <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
              <img
                src={images[currentImageIndex]}
                alt={gemstone.name}
                className="w-full h-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative aspect-square rounded-lg overflow-hidden ${
                      currentImageIndex === idx ? 'ring-2 ring-primary' : 'opacity-60 hover:opacity-100'
                    } transition-all duration-300`}
                  >
                    <img
                      src={img}
                      alt={`${gemstone.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground tracking-widest mb-2 uppercase">
                {gemstone.gemstone_type}
              </p>
              <h1 className="text-4xl md:text-5xl font-serif mb-4">{gemstone.name}</h1>
              {gemstone.origin && (
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="italic">{gemstone.origin}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 py-6 border-y border-border">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-3 py-1 rounded ${currency === 'USD' ? 'bg-primary text-primary-foreground' : 'bg-gray-100'}`}
                >
                  USD
                </button>
                <button
                  onClick={() => setCurrency('KES')}
                  className={`px-3 py-1 rounded ${currency === 'KES' ? 'bg-primary text-primary-foreground' : 'bg-gray-100'}`}
                >
                  KES
                </button>
              </div>
              <div className="text-4xl font-serif font-semibold">
                {currency === 'USD' ? '$' : 'KSh'}{price.toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {gemstone.carat_weight && (
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Carat Weight</p>
                  <p className="text-xl font-semibold">{gemstone.carat_weight} ct</p>
                </div>
              )}
              {gemstone.cut && (
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Cut</p>
                  <p className="text-xl font-semibold">{gemstone.cut}</p>
                </div>
              )}
              {gemstone.clarity && (
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Clarity</p>
                  <p className="text-xl font-semibold">{gemstone.clarity}</p>
                </div>
              )}
              {gemstone.color_grade && (
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Color Grade</p>
                  <p className="text-xl font-semibold">{gemstone.color_grade}</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className={`w-full btn-primary flex items-center justify-center gap-2 ${addedToCart ? 'bg-green-600 hover:bg-green-600' : ''}`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={handleWhatsAppInquiry}
                className="w-full btn-outline flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Inquire via WhatsApp
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">Authenticity Guaranteed</p>
                  <p className="text-sm text-muted-foreground">Certified by expert gemologists</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">Ethically Sourced</p>
                  <p className="text-sm text-muted-foreground">Direct from African miners</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {gemstone.description && (
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-serif mb-6">The Story</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed text-muted-foreground">
                {gemstone.description}
              </p>
            </div>
          </div>
        )}

        {gemstone.certificate_url && (
          <div className="max-w-4xl mx-auto mb-16 bg-white p-8 rounded-lg">
            <h2 className="text-2xl font-serif mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              Certificate of Authenticity
            </h2>
            <p className="text-muted-foreground mb-4">
              This gemstone comes with a certificate of authenticity from our expert gemologists.
            </p>
            <a
              href={gemstone.certificate_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-block"
            >
              View Certificate
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
