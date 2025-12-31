
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { STORE_INFO } from '@/lib/data';
import { Send, MessageCircle } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert('Message sent! We will get back to you shortly.');
    reset();
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-skate-dark py-20 border-b border-skate-gray">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-4">Contact Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Got questions about gear or just want to chat? Hit us up.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="max-w-2xl mx-auto">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            <a 
              href={STORE_INFO.socials.whatsapp} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white py-4 rounded font-bold uppercase tracking-wide transition-colors"
            >
              <MessageCircle className="w-6 h-6" /> Chat on WhatsApp
            </a>
            <a 
              href={`mailto:${STORE_INFO.email}`}
              className="flex items-center justify-center gap-3 bg-white hover:bg-gray-200 text-skate-black py-4 rounded font-bold uppercase tracking-wide transition-colors"
            >
              <Send className="w-5 h-5" /> Email Us
            </a>
          </div>

          <div className="relative flex py-5 items-center mb-12">
            <div className="flex-grow border-t border-gray-700"></div>
            <span className="flex-shrink-0 mx-4 text-gray-500 uppercase text-sm font-bold tracking-widest">Or Send a Message</span>
            <div className="flex-grow border-t border-gray-700"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-gray-400">Name</label>
                <input
                  {...register('name')}
                  className="w-full bg-skate-gray border border-transparent focus:border-skate-accent text-white px-4 py-3 outline-none transition-colors"
                  placeholder="Your Name"
                />
                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-gray-400">Email</label>
                <input
                  {...register('email')}
                  className="w-full bg-skate-gray border border-transparent focus:border-skate-accent text-white px-4 py-3 outline-none transition-colors"
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase text-gray-400">Message</label>
              <textarea
                {...register('message')}
                rows={5}
                className="w-full bg-skate-gray border border-transparent focus:border-skate-accent text-white px-4 py-3 outline-none transition-colors"
                placeholder="What's on your mind?"
              />
              {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-skate-accent text-skate-black font-bold py-4 uppercase tracking-widest hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
