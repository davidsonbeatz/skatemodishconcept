
'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, CATEGORIES } from '@/lib/data';
import ProductCard from '@/components/ui/ProductCard';
import { Search, Filter } from 'lucide-react';
import { clsx } from 'clsx';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
        <h1 className="text-4xl font-black uppercase text-white">Shop</h1>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-skate-dark border border-skate-gray text-white pl-10 pr-4 py-2 w-full sm:w-64 focus:outline-none focus:border-skate-accent"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar / Filters */}
        <div className="w-full lg:w-64 shrink-0 space-y-8">
          <div>
            <h3 className="text-lg font-bold uppercase text-white mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4 text-skate-accent" /> Categories
            </h3>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={clsx(
                  "text-left px-4 py-2 text-sm uppercase font-medium transition-colors border-l-2",
                  activeCategory === 'all' 
                    ? "border-skate-accent text-white bg-skate-gray/50" 
                    : "border-transparent text-gray-400 hover:text-white hover:bg-skate-gray/20"
                )}
              >
                All Products
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={clsx(
                    "text-left px-4 py-2 text-sm uppercase font-medium transition-colors border-l-2",
                    activeCategory === cat.id 
                      ? "border-skate-accent text-white bg-skate-gray/50" 
                      : "border-transparent text-gray-400 hover:text-white hover:bg-skate-gray/20"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-skate-dark border border-skate-gray">
              <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
              <button 
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-4 text-skate-accent hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-skate-black" />}>
      <ShopContent />
    </Suspense>
  );
}
