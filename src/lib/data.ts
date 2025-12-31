
export const STORE_INFO = {
  name: "Skate Modish Concept",
  tagline: "Your Local Skate Culture Headquarters – Boards, Gear, Apparel",
  address: "Shop A3036, Main Tejousho Shopping Complex, Phase 1, Yaba, Lagos, Nigeria",
  phone: "0706 099 5631",
  email: "info@skatemodishconcept.com", // Placeholder
  hours: "Daily 8:00 – 19:00",
  socials: {
    instagram: "https://www.instagram.com/skatemodishconcept_official/",
    facebook: "https://www.facebook.com/lovesk8lovelife",
    whatsapp: "https://wa.me/2347060995631", // Derived from phone
  },
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.106628859187!2d3.3681928!3d6.507684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8c5f6068285d%3A0x696652425420364!2sSkate%20Modish%20Concept!5e0!3m2!1sen!2sng!4v1709123456789!5m2!1sen!2sng" // Approximate embed based on coords
};

export const CATEGORIES = [
  { id: 'skateboards', name: 'Skateboards', image: '/images/cat-skateboards.jpg' },
  { id: 'wheels-trucks', name: 'Wheels & Trucks', image: '/images/cat-wheels.jpg' },
  { id: 'protective-gear', name: 'Protective Gear', image: '/images/cat-gear.jpg' },
  { id: 'apparel', name: 'Apparel', image: '/images/cat-apparel.jpg' },
  { id: 'accessories', name: 'Accessories', image: '/images/cat-accessories.jpg' },
];

export const PRODUCTS = [
  {
    id: '1',
    name: 'Pro Street Deck - Lagos Edition',
    category: 'skateboards',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1520045864981-8fee1b54b17c?q=80&w=600&auto=format&fit=crop',
    description: 'High quality 7-ply maple deck featuring custom Lagos street art graphics.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Neon Cruiser Complete',
    category: 'skateboards',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?q=80&w=600&auto=format&fit=crop',
    description: 'Perfect for cruising the streets of Yaba. Smooth ride, vibrant colors.',
    rating: 4.5,
  },
  {
    id: '3',
    name: 'Spitfire Formula Four Wheels',
    category: 'wheels-trucks',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1531565637446-32307b194362?q=80&w=600&auto=format&fit=crop',
    description: 'The best wheels in the game. Unmatched abrasion resistance and speed.',
    rating: 5,
  },
  {
    id: '4',
    name: 'Independent Trucks 149',
    category: 'wheels-trucks',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1567539548683-50d188981427?q=80&w=600&auto=format&fit=crop', // Placeholder truck image
    description: 'Durable, high-performance trucks for any type of skateboarding.',
    rating: 4.8,
  },
  {
    id: '5',
    name: 'Triple 8 Helmet',
    category: 'protective-gear',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1558507652-2d9626c4e67a?q=80&w=600&auto=format&fit=crop',
    description: 'Stay safe with this certified skate helmet. Comfortable fit and cool design.',
    rating: 4.7,
  },
  {
    id: '6',
    name: 'Knee & Elbow Pads Set',
    category: 'protective-gear',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1563990112129-a9a7f9a88d8f?q=80&w=600&auto=format&fit=crop', // Placeholder
    description: 'Essential protection for vert and street skating.',
    rating: 4.5,
  },
  {
    id: '7',
    name: 'Skate Modish Logo Tee',
    category: 'apparel',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=600&auto=format&fit=crop',
    description: 'Official store merchandise. 100% cotton.',
    rating: 5,
  },
  {
    id: '8',
    name: 'Thrasher Hoodie',
    category: 'apparel',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
    description: 'Classic skate hoodie to keep you warm during evening sessions.',
    rating: 4.9,
  },
];

export const REVIEWS = [
  {
    id: 1,
    name: "Peter",
    rating: 5,
    text: "Outstanding products and customer service!! Got my top notch skateboard from him.",
    date: "8 months ago"
  },
  {
    id: 2,
    name: "Taylor",
    rating: 5,
    text: "Good place to get your skateboard and other sports equipment.",
    date: "9 months ago"
  },
  {
    id: 3,
    name: "Yomi",
    rating: 5,
    text: "They are good. We contacted them to help us share fliers around Ikorodu environs and they delivered effectively.",
    date: "11 months ago"
  },
  {
    id: 4,
    name: "Anonymous Skater",
    rating: 4,
    text: "Ordered skates online… got the wrong pair 😅. So I went down to Tejousho myself to exchange it...and I’m glad I did! The shop owner was super friendly, patient, and really knows his onions.",
    date: "3 months ago"
  },
  {
    id: 5,
    name: "Customer",
    rating: 5,
    text: "Ordered for a Skateboard and I got it instantly even though we were not in the same state. I highly recommend.",
    date: "2 months ago"
  }
];
