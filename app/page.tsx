import { supabase } from '@/lib/supabase';
import GemstoneCard from '@/components/gemstones/GemstoneCard';
import Link from 'next/link';
import { ArrowRight, MoveRight } from 'lucide-react';

export const revalidate = 60;

async function getFeaturedGemstones() {
  const { data, error } = await supabase
    .from('gemstones')
    .select('*')
    .eq('is_featured', true)
    .eq('is_available', true)
    .limit(3);

  if (error) {
    console.error('Error fetching featured gemstones:', error);
    return [];
  }

  return data || [];
}

export default async function Home() {
  const featuredGems = await getFeaturedGemstones();

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] sm:min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.4)',
          }}
        />

        <div className="relative z-10 text-center px-6 sm:px-8 max-w-5xl mx-auto animation-fade-in">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-6 sm:mb-8 font-light">
            Heaven&apos;s Treasures from Africa
          </p>
          <h1 className="text-white mb-8 sm:mb-12 font-light text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
            Where Earth<br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>Meets Elegance
          </h1>
          <div className="max-w-2xl mx-auto mb-12 sm:mb-16">
            <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light">
              Discover Africa&apos;s most exquisite gemstones, each bearing witness to ancient geological wonders and ethical artisanship.
            </p>
          </div>
          <Link href="/shop">
            <button className="btn-outline border-white/30 text-white hover:bg-white hover:text-foreground backdrop-blur-sm group inline-flex items-center gap-3">
              Explore Collection
              <MoveRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          </Link>
        </div>

        <div className="absolute bottom-12 sm:bottom-16 left-1/2 -translate-x-1/2 z-10 animation-float hidden sm:block">
          <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      <section className="py-20 sm:py-32 lg:py-40 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 sm:mb-20 lg:mb-24 animation-slide-up">
            <p className="text-xs tracking-[0.2em] uppercase mb-4 sm:mb-6 font-light text-muted-foreground">
              Featured Collection
            </p>
            <h2 className="mb-6 sm:mb-8 font-light text-3xl sm:text-4xl lg:text-5xl">Curated Selections</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-sm sm:text-base px-4">
              Each gemstone represents the pinnacle of natural beauty, sourced with integrity and presented with reverence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16 lg:mb-20">
            {featuredGems.map((gemstone, index) => (
              <div
                key={gemstone.id}
                className="animation-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <GemstoneCard gemstone={gemstone} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/shop">
              <button className="btn-outline group inline-flex items-center gap-3">
                View All
                <MoveRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 lg:py-32 px-6 sm:px-8 lg:px-12 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">
            <div className="animation-slide-up">
              <p className="text-xs tracking-[0.2em] uppercase mb-4 sm:mb-6 font-light text-muted-foreground">
                Our Philosophy
              </p>
              <h2 className="mb-6 sm:mb-8 font-light text-3xl sm:text-4xl lg:text-5xl">Ethical Luxury</h2>
              <div className="space-y-4 sm:space-y-6 text-muted-foreground leading-relaxed text-sm sm:text-base">
                <p>
                  We believe true luxury extends beyond beauty. Each gemstone in our collection is ethically sourced, supporting local mining communities across Kenya, Tanzania, and East Africa.
                </p>
                <p>
                  Our commitment to transparency means every piece comes with complete provenance documentation, ensuring your investment supports sustainable practices and fair labor.
                </p>
              </div>
              <Link href="/about">
                <button className="mt-12 btn-outline group inline-flex items-center gap-3">
                  Learn More
                  <MoveRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              </Link>
            </div>

            <div
              className="relative h-[400px] sm:h-[500px] lg:h-[600px] animation-slide-up order-first lg:order-last"
              style={{ animationDelay: '200ms' }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.pexels.com/photos/13595660/pexels-photo-13595660.jpeg)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32 lg:py-40 px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.2em] uppercase mb-4 sm:mb-6 font-light text-muted-foreground">
            The Tsavorite Story
          </p>
          <h2 className="mb-6 sm:mb-8 font-light text-3xl sm:text-4xl lg:text-5xl">Kenya&apos;s Green Treasure</h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-10 sm:mb-12 max-w-2xl mx-auto px-4">
            Discovered in 1967 in the Tsavo region, this brilliant green garnet has become one of the world&apos;s most coveted gemstones, rivaling emerald in beauty while surpassing it in brilliance.
          </p>
          <Link href="/journal/story-of-tsavorite">
            <button className="btn-outline group inline-flex items-center gap-3">
              Read the Story
              <MoveRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          </Link>
        </div>
      </section>

      <section className="py-20 sm:py-28 lg:py-32 px-6 sm:px-8 lg:px-12 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6 sm:mb-8 font-light text-3xl sm:text-4xl lg:text-5xl">Begin Your Collection</h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-10 sm:mb-12 max-w-2xl mx-auto px-4">
            Whether seeking a statement piece or building a curated collection, we invite you to explore gemstones that resonate with your aesthetic.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="/shop">
              <button className="btn-primary group inline-flex items-center gap-3">
                Explore Collection
                <MoveRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </Link>
            <Link href="/contact">
              <button className="btn-outline group inline-flex items-center gap-3">
                Schedule Viewing
                <MoveRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
