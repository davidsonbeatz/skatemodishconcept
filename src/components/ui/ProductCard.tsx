
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group relative bg-skate-dark border border-skate-gray overflow-hidden hover:border-skate-accent transition-colors">
      <div className="relative aspect-square overflow-hidden bg-gray-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => addItem(product)}
            className="bg-skate-accent text-skate-black font-bold px-6 py-3 uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform"
          >
            <ShoppingCart className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{product.category}</p>
        <Link href={`/shop/${product.id}`}>
          <h3 className="text-white font-bold text-lg mb-2 leading-tight group-hover:text-skate-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-skate-accent font-mono text-xl">₦{product.price.toLocaleString()}</p>
      </div>
    </div>
  );
}
