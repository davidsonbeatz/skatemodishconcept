
import Link from 'next/link';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { STORE_INFO } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-skate-dark border-t border-skate-gray pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="bg-skate-accent w-8 h-8 flex items-center justify-center -skew-x-12">
                <span className="font-bold text-skate-black skew-x-12">SM</span>
              </div>
              <span className="font-bold text-xl uppercase text-white">Skate Modish</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Your premier destination for skate culture in Lagos. Boards, gear, and apparel for the streets.
            </p>
            <div className="flex gap-4">
              <a href={STORE_INFO.socials.instagram} target="_blank" rel="noreferrer" className="bg-skate-gray p-2 rounded hover:bg-skate-accent hover:text-skate-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={STORE_INFO.socials.facebook} target="_blank" rel="noreferrer" className="bg-skate-gray p-2 rounded hover:bg-skate-accent hover:text-skate-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Shop</h3>
            <ul className="space-y-3">
              <li><Link href="/shop?category=skateboards" className="text-gray-400 hover:text-skate-accent transition-colors">Skateboards</Link></li>
              <li><Link href="/shop?category=wheels-trucks" className="text-gray-400 hover:text-skate-accent transition-colors">Wheels & Trucks</Link></li>
              <li><Link href="/shop?category=protective-gear" className="text-gray-400 hover:text-skate-accent transition-colors">Protective Gear</Link></li>
              <li><Link href="/shop?category=apparel" className="text-gray-400 hover:text-skate-accent transition-colors">Apparel</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-skate-accent shrink-0 mt-1" />
                <span>{STORE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-skate-accent shrink-0" />
                <span>{STORE_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-skate-accent shrink-0" />
                <span>{STORE_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Stay updated with new drops and local skate events.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-skate-gray border-none text-white px-4 py-2 w-full focus:ring-1 focus:ring-skate-accent outline-none text-sm"
              />
              <button className="bg-skate-accent text-skate-black font-bold px-4 py-2 hover:bg-white transition-colors">
                GO
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-skate-gray pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-wide">
          <p>&copy; {new Date().getFullYear()} Skate Modish Concept. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
