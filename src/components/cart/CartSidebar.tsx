
'use client';

import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import { STORE_INFO } from '@/lib/data';
import { MessageCircle } from 'lucide-react';

export default function CartSidebar() {
  const { isCartOpen, setIsCartOpen, items, removeItem, updateQuantity, totalPrice } = useCart();

  const handleCheckout = () => {
    const message = `Hello Skate Modish, I would like to order:%0A%0A${items
      .map((item) => `- ${item.quantity}x ${item.name} (₦${item.price.toLocaleString()})`)
      .join('%0A')}%0A%0A*Total: ₦${totalPrice.toLocaleString()}*`;
    
    window.open(`${STORE_INFO.socials.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-skate-dark border-l border-skate-gray z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-skate-gray flex justify-between items-center">
              <h2 className="text-xl font-bold uppercase tracking-wider text-white">Your Cart</h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-skate-gray rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-skate-gray rounded-full flex items-center justify-center">
                    <X className="w-8 h-8 text-gray-500" />
                  </div>
                  <p className="text-gray-400">Your cart is empty.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-skate-accent hover:underline uppercase text-sm font-bold"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-20 h-20 bg-white rounded overflow-hidden shrink-0">
                      <Image 
                        src={item.image} 
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-white text-sm line-clamp-1">{item.name}</h3>
                        <p className="text-skate-accent font-mono">₦{item.price.toLocaleString()}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3 bg-skate-gray rounded px-2 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="text-gray-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-mono w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="text-gray-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-gray-500 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-skate-gray bg-skate-black">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-400 uppercase text-sm">Total</span>
                  <span className="text-2xl font-bold text-white font-mono">₦{totalPrice.toLocaleString()}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-[#25D366] text-white font-bold py-4 uppercase tracking-widest hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" /> Checkout on WhatsApp
                </button>
                <p className="text-center text-xs text-gray-500 mt-4">
                  Order processing & shipping handled via WhatsApp.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
