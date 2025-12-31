
import { PRODUCTS } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import AddToCartButton from './AddToCartButton';
import { Star, Truck, ShieldCheck } from 'lucide-react';

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image */}
        <div className="relative aspect-square bg-skate-dark border border-skate-gray overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Details */}
        <div>
          <p className="text-skate-accent font-bold uppercase tracking-widest mb-2">{product.category}</p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase leading-none">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-8">
            <p className="text-3xl font-mono text-white">₦{product.price.toLocaleString()}</p>
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-skate-accent fill-skate-accent" />
              <span className="text-gray-400 font-bold">{product.rating}</span>
            </div>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-8 border-b border-skate-gray pb-8">
            {product.description}
          </p>

          <div className="mb-8">
            <AddToCartButton product={product} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 text-gray-400">
              <Truck className="w-5 h-5 text-skate-accent" />
              <span className="text-sm uppercase font-bold">Fast Delivery in Lagos</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <ShieldCheck className="w-5 h-5 text-skate-accent" />
              <span className="text-sm uppercase font-bold">Authentic Gear</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
