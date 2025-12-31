
import Image from 'next/image';
import { STORE_INFO } from '@/lib/data';

export default function About() {
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-skate-dark py-20 border-b border-skate-gray">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-4">About Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Fueling the Lagos skate scene, one deck at a time.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-skate-accent uppercase tracking-widest mb-4">Our Story</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                Skate Modish Concept was born out of a passion for skateboarding and a desire to bring quality gear to the growing community in Lagos. Located in the heart of Yaba, we are more than just a retail store; we are a hub for skaters, artists, and street culture enthusiasts.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-skate-accent uppercase tracking-widest mb-4">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                To support local skaters and promote skate culture in Nigeria. We believe in the power of skateboarding to bring people together, foster creativity, and encourage an active lifestyle. Whether you need a new setup, protective gear, or just want to talk skate, our doors are open.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-skate-accent uppercase tracking-widest mb-4">What We Offer</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Professional Grade Skateboards & Decks</li>
                <li>High-Performance Wheels, Trucks & Bearings</li>
                <li>Certified Protective Gear (Helmets, Pads)</li>
                <li>Streetwear Apparel & Accessories</li>
                <li>Expert Advice & Board Assembly</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-64 md:h-80 bg-gray-800 rounded-lg overflow-hidden transform translate-y-8">
              <Image 
                src="https://images.unsplash.com/photo-1541703647192-353683a483e3?q=80&w=600&auto=format&fit=crop"
                alt="Skate culture"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-64 md:h-80 bg-gray-800 rounded-lg overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1525092042294-b7782633df57?q=80&w=600&auto=format&fit=crop"
                alt="Skate shop vibe"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-64 md:h-80 bg-gray-800 rounded-lg overflow-hidden col-span-2">
              <Image 
                src="https://images.unsplash.com/photo-1621503716654-e4c703b74313?q=80&w=1200&auto=format&fit=crop"
                alt="Skateboarding trick"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
