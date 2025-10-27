import Image from 'next/image';
import { Shield, Heart, Globe, Users, Sparkles, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/13595660/pexels-photo-13595660.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animation-fade-in">
          <p className="text-accent font-medium tracking-[0.3em] mb-4 text-sm uppercase">
            Our Story
          </p>
          <h1 className="text-white mb-6 text-shadow-luxury">
            Heaven&apos;s Treasures from Africa
          </h1>
          <p className="text-white/90 text-xl max-w-3xl mx-auto leading-relaxed">
            Bringing the world&apos;s finest African gemstones to the global stage through ethical sourcing and authentic storytelling.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="order-2 lg:order-1">
              <p className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
                The Nolani Story
              </p>
              <h2 className="mb-6">Where Earth Meets Elegance</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Nolani Gems was born from a profound appreciation for Africa&apos;s geological wonders and a vision to share these treasures with the world. Our name, derived from &quot;Nol&quot; representing luxury minimalism and &quot;Lani&quot; meaning heavenly, embodies our mission to present earth&apos;s precious gifts as works of art.
                </p>
                <p>
                  Based in the heart of East Africa, we work directly with local mining communities in Kenya, Tanzania, and beyond. Our journey began with a single Tsavorite stone from the Tsavo region, and has grown into a curated collection of the continent&apos;s most exceptional gemstones.
                </p>
                <p>
                  Each stone we present tells a story of ancient volcanic activity, patient geological processes, and the skilled hands that brought it from the earth to your collection. We believe that luxury means more than beauty—it means authenticity, responsibility, and heritage.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg"
                alt="African gemstone mining"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="mb-6">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every decision we make is guided by principles that honor both our heritage and our future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mb-6 rounded-full gradient-emerald flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif mb-4">Ethical Sourcing</h3>
              <p className="text-muted-foreground leading-relaxed">
                We partner directly with mining communities, ensuring fair wages, safe working conditions, and sustainable practices that benefit local economies.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mb-6 rounded-full gradient-gold flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif mb-4">Exceptional Quality</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every gemstone undergoes rigorous evaluation by expert gemologists, meeting the highest international standards for clarity, cut, and color.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mb-6 rounded-full gradient-emerald flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif mb-4">Authentic Storytelling</h3>
              <p className="text-muted-foreground leading-relaxed">
                Each piece comes with its unique story—from geological formation to the hands that discovered it—preserving Africa&apos;s rich heritage.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mb-6 rounded-full gradient-gold flex items-center justify-center">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif mb-4">Global Standards</h3>
              <p className="text-muted-foreground leading-relaxed">
                While rooted in African heritage, we meet international luxury standards, making our gemstones accessible to collectors worldwide.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mb-6 rounded-full gradient-emerald flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif mb-4">Community Impact</h3>
              <p className="text-muted-foreground leading-relaxed">
                A portion of every sale supports education, healthcare, and infrastructure development in the mining communities we partner with.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mb-6 rounded-full gradient-gold flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif mb-4">Transparency</h3>
              <p className="text-muted-foreground leading-relaxed">
                We provide complete traceability for every gemstone, from mine to market, with certified documentation and ethical guarantees.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-matte-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6 text-white">Our Mission</h2>
          <p className="text-2xl text-gray-300 leading-relaxed mb-8">
            To elevate Africa&apos;s natural treasures to the world stage, creating a new standard for ethical luxury that honors the earth, empowers communities, and celebrates the timeless beauty of African gemstones.
          </p>
          <p className="text-xl text-gray-400 leading-relaxed">
            Every gemstone we offer is not just a purchase—it&apos;s an investment in Africa&apos;s future, a piece of geological history, and a commitment to responsible luxury.
          </p>
        </div>
      </section>

      <section
        className="relative py-32 px-4 parallax-section"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/13595660/pexels-photo-13595660.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h2 className="mb-8 text-white">Join Our Journey</h2>
          <p className="text-xl leading-relaxed mb-8 text-white/90">
            Discover gemstones that carry the soul of Africa and become part of a movement that redefines ethical luxury.
          </p>
          <a href="/shop" className="btn-outline border-white text-white hover:bg-white hover:text-foreground inline-block">
            Explore the Collection
          </a>
        </div>
      </section>
    </div>
  );
}
