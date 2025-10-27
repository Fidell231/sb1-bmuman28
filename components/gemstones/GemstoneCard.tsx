'use client';

import Link from 'next/link';
import { Gemstone } from '@/lib/supabase';
import { ArrowRight } from 'lucide-react';

interface GemstoneCardProps {
  gemstone: Gemstone;
}

export default function GemstoneCard({ gemstone }: GemstoneCardProps) {
  const imageUrl = gemstone.images && gemstone.images.length > 0
    ? gemstone.images[0]
    : 'https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg?auto=compress&cs=tinysrgb&w=800';

  return (
    <Link href={`/shop/${gemstone.id}`}>
      <div className="luxury-card group cursor-pointer">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted/30">
          <img
            src={imageUrl}
            alt={gemstone.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="pt-6">
          <div className="text-xs text-muted-foreground tracking-[0.15em] uppercase mb-3 font-light">
            {gemstone.gemstone_type}
          </div>
          <h3 className="font-serif text-xl mb-4 font-light transition-opacity duration-500 group-hover:opacity-60">
            {gemstone.name}
          </h3>
          <div className="flex items-baseline justify-between">
            <div>
              {gemstone.carat_weight && (
                <p className="text-sm text-muted-foreground mb-2 font-light">
                  {gemstone.carat_weight} ct
                </p>
              )}
              <p className="text-xl font-light">
                ${gemstone.price_usd.toLocaleString()}
              </p>
            </div>
          </div>
          {gemstone.origin && (
            <p className="text-xs text-muted-foreground mt-4 font-light">
              {gemstone.origin}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
