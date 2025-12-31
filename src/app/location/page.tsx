
import { STORE_INFO } from '@/lib/data';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-skate-dark py-20 border-b border-skate-gray">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-4">Find Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Drop by the shop to check out the latest gear or just say hi.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info Card */}
          <div className="lg:col-span-1 bg-skate-gray p-8 h-fit">
            <h2 className="text-2xl font-bold uppercase text-white mb-8 border-b border-gray-600 pb-4">Store Info</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-skate-black p-3 rounded h-fit">
                  <MapPin className="w-6 h-6 text-skate-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-white uppercase mb-2">Address</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {STORE_INFO.address}
                  </p>
                  <a 
                    href="https://maps.app.goo.gl/4qzVabVUy86Q4iwv5" 
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-skate-accent text-sm font-bold uppercase mt-2 hover:underline"
                  >
                    <Navigation className="w-4 h-4" /> Get Directions
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-skate-black p-3 rounded h-fit">
                  <Clock className="w-6 h-6 text-skate-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-white uppercase mb-2">Hours</h3>
                  <p className="text-gray-300">
                    {STORE_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-skate-black p-3 rounded h-fit">
                  <Phone className="w-6 h-6 text-skate-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-white uppercase mb-2">Contact</h3>
                  <p className="text-gray-300">
                    {STORE_INFO.phone}
                  </p>
                  <a href={`tel:${STORE_INFO.phone.replace(/\s/g, '')}`} className="text-sm text-gray-500 hover:text-white">Call Now</a>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 h-[500px] bg-gray-800 border-2 border-skate-gray relative group">
             <iframe
              src={STORE_INFO.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:filter-none transition-all duration-500"
            ></iframe>
            <div className="absolute top-4 right-4 bg-skate-black px-4 py-2 text-xs font-bold uppercase text-white border border-skate-accent pointer-events-none">
              Tejuosho Shopping Complex
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
