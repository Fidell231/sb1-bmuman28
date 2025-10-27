'use client';

import { useState, useEffect } from 'react';
import { supabase, Gemstone } from '@/lib/supabase';
import GemstoneCard from '@/components/gemstones/GemstoneCard';
import { Filter } from 'lucide-react';

export default function ShopPage() {
  const [gemstones, setGemstones] = useState<Gemstone[]>([]);
  const [filteredGemstones, setFilteredGemstones] = useState<Gemstone[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchGemstones();
  }, []);

  useEffect(() => {
    let filtered = [...gemstones];

    if (selectedType !== 'all') {
      filtered = filtered.filter(gem => gem.gemstone_type.toLowerCase() === selectedType.toLowerCase());
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price_usd - b.price_usd);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price_usd - a.price_usd);
        break;
      case 'carat':
        filtered.sort((a, b) => (b.carat_weight || 0) - (a.carat_weight || 0));
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => {
          if (a.is_featured && !b.is_featured) return -1;
          if (!a.is_featured && b.is_featured) return 1;
          return 0;
        });
        break;
    }

    setFilteredGemstones(filtered);
  }, [gemstones, selectedType, sortBy]);

  async function fetchGemstones() {
    try {
      const { data, error } = await supabase
        .from('gemstones')
        .select('*')
        .eq('is_available', true);

      if (error) {
        console.error('Error fetching gemstones:', error);
        setGemstones([]);
      } else {
        console.log('Fetched gemstones:', data);
        setGemstones(data || []);
      }
    } catch (err) {
      console.error('Exception fetching gemstones:', err);
      setGemstones([]);
    } finally {
      setLoading(false);
    }
  }


  const gemstoneTypes = ['all', ...Array.from(new Set(gemstones.map(g => g.gemstone_type)))];

  return (
    <div className="min-h-screen">
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.4)',
          }}
        />

        <div className="relative z-10 text-center px-6 sm:px-8 max-w-4xl mx-auto animation-fade-in">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-6 sm:mb-8 font-light">
            The Collection
          </p>
          <h1 className="text-white mb-6 sm:mb-8 font-light text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            Discover Our Gemstones
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-light">
            Each piece is a testament to nature&apos;s artistry and Africa&apos;s geological treasures.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 sm:mb-16 gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif mb-2 font-light">Collection</h2>
            <p className="text-muted-foreground text-sm font-light">
              {filteredGemstones.length} {filteredGemstones.length === 1 ? 'piece' : 'pieces'} available
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Debug: Loading={loading.toString()}, Total={gemstones.length}, Filtered={filteredGemstones.length}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden btn-outline flex items-center justify-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-6 py-3 border border-border bg-white focus:outline-none focus:ring-1 focus:ring-foreground text-xs tracking-[0.1em] uppercase font-light transition-all duration-300"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="carat">Carat Weight</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-muted/20 p-8 sticky top-32">
              <h3 className="font-serif text-lg mb-8 font-light">Filter by Type</h3>
              <div className="space-y-2">
                {gemstoneTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`w-full text-left px-4 py-3 transition-all duration-500 text-sm font-light ${
                      selectedType === type
                        ? 'bg-foreground text-background'
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="luxury-card animate-pulse">
                    <div className="aspect-[3/4] bg-muted/30" />
                    <div className="pt-6">
                      <div className="h-3 bg-muted/30 mb-3 w-1/3" />
                      <div className="h-5 bg-muted/30 mb-4" />
                      <div className="h-6 bg-muted/30 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredGemstones.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
                {filteredGemstones.map((gemstone, index) => (
                  <div
                    key={gemstone.id}
                    className="animation-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <GemstoneCard gemstone={gemstone} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 sm:py-32">
                <p className="text-xl sm:text-2xl font-serif text-muted-foreground mb-4 font-light">
                  No gemstones found
                </p>
                <p className="text-muted-foreground mb-8 text-sm font-light">
                  Try adjusting your filters to see more results
                </p>
                <button
                  onClick={() => {
                    setSelectedType('all');
                    setSortBy('featured');
                  }}
                  className="btn-outline"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
