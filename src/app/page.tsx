
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { PRODUCTS, CATEGORIES, REVIEWS } from '@/lib/data';
import ProductCard from '@/components/ui/ProductCard';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1564982752979-3f7bc974d29a?q=80&w=1920&auto=format&fit=crop"
            alt="Skateboarding in Lagos"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-skate-black via-skate-black/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-skate-accent font-bold uppercase tracking-[0.2em] mb-4">Lagos Skate Culture</h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-white mb-6 leading-none">
              Skate Modish<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Concept</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
              Your Local Skate Culture Headquarters – Boards, Gear, Apparel. 
              Representing the streets of Yaba.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link 
                href="/shop" 
                className="bg-skate-accent text-skate-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Shop Now
              </Link>
              <Link 
                href="/about" 
                className="border border-white text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-skate-black transition-colors"
              >
                About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl md:text-4xl font-black uppercase italic text-white">Shop by Category</h2>
          <Link href="/shop" className="text-skate-accent hover:text-white flex items-center gap-2 uppercase font-bold text-sm tracking-widest">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.slice(0, 3).map((cat, index) => (
            <Link 
              key={cat.id} 
              href={`/shop?category=${cat.id}`}
              className={`group relative h-80 overflow-hidden border border-skate-gray ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-white uppercase italic">{cat.name}</h3>
                <span className="text-skate-accent text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 block mt-2">
                  Explore
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-skate-dark py-20 border-y border-skate-gray">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black uppercase italic text-white mb-10 text-center">Fresh Drops</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[600px] w-full border-2 border-skate-accent p-4">
            <div className="relative w-full h-full overflow-hidden bg-gray-800">
              <Image
                src="https://images.unsplash.com/photo-1534068590799-09895a701e3e?q=80&w=800&auto=format&fit=crop"
                alt="Skater doing a trick"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-skate-black p-4 border border-skate-gray">
              <p className="text-4xl font-black text-white">EST.</p>
              <p className="text-4xl font-black text-skate-accent">2020</p>
            </div>
          </div>
          <div>
            <h2 className="text-skate-accent font-bold uppercase tracking-widest mb-4">About The Shop</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase text-white mb-6 leading-none">
              More Than Just <br /> A Skate Shop
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Skate Modish Concept is the heart of the skateboarding community in Yaba, Lagos. 
              We don't just sell boards; we fuel the culture. Whether you're a pro shredding the streets 
              or a beginner picking up your first deck, we've got you covered with authentic gear 
              and expert advice.
            </p>
            <Link 
              href="/about" 
              className="inline-block bg-white text-skate-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-skate-accent transition-colors"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black uppercase italic text-white mb-12 text-center">Community Love</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((review) => (
            <div key={review.id} className="bg-skate-gray p-8 rounded-sm relative">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < review.rating ? 'text-skate-accent fill-skate-accent' : 'text-gray-600'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6">"{review.text}"</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-white uppercase">{review.name}</span>
                <span className="text-xs text-gray-500">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 text-center">
        <div className="bg-gradient-to-r from-skate-accent to-skate-cyan p-[1px]">
          <div className="bg-skate-black py-16 px-4">
            <h2 className="text-3xl md:text-4xl font-black uppercase text-white mb-4">Visit Us In Yaba</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Come check out the latest gear, hang out with the team, and vibe with the community.
            </p>
            <Link 
              href="/location" 
              className="inline-block border border-skate-accent text-skate-accent px-8 py-4 font-bold uppercase tracking-widest hover:bg-skate-accent hover:text-skate-black transition-colors"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
