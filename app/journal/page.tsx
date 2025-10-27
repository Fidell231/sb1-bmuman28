import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowRight } from 'lucide-react';

export const revalidate = 60;

async function getJournalPosts() {
  const { data, error } = await supabase
    .from('journal_posts')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false });

  if (error) {
    console.error('Error fetching journal posts:', error);
    return [];
  }

  return data || [];
}

export default async function JournalPage() {
  const posts = await getJournalPosts();

  return (
    <div className="min-h-screen">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animation-fade-in">
          <p className="text-accent font-medium tracking-[0.3em] mb-4 text-sm uppercase">
            The Journal
          </p>
          <h1 className="text-white mb-6 text-shadow-luxury">
            Stories from the Earth
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto leading-relaxed">
            Explore the fascinating world of African gemstones through stories of discovery, heritage, and craftsmanship.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-2xl font-serif text-muted-foreground">
              No journal posts available yet.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {posts.map((post, index) => (
              <article
                key={post.id}
                className={`grid grid-cols-1 ${
                  index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'
                } gap-12 items-center animation-slide-up`}
              >
                <div className={index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}>
                  <div className="relative h-[400px] rounded-lg overflow-hidden group">
                    <Image
                      src={post.cover_image || 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg'}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>

                <div className={index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}>
                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(post.published_at || post.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>

                  <h2 className="text-3xl md:text-4xl font-serif mb-4 hover:text-primary transition-colors">
                    <Link href={`/journal/${post.slug}`}>{post.title}</Link>
                  </h2>

                  {post.excerpt && (
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  )}

                  <Link
                    href={`/journal/${post.slug}`}
                    className="inline-flex items-center text-primary font-medium hover:gap-3 transition-all duration-300 group"
                  >
                    Read Full Story
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
