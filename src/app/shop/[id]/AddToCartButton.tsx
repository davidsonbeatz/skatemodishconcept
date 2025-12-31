
'use client';

import { useCart } from '@/context/CartContext';
import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    addItem(product);
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={isAdding}
      className="w-full md:w-auto bg-skate-accent text-skate-black font-bold px-12 py-4 uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-3 disabled:opacity-75 disabled:cursor-not-allowed"
    >
      <ShoppingCart className="w-5 h-5" />
      {isAdding ? 'Added!' : 'Add to Cart'}
    </button>
  );
}
