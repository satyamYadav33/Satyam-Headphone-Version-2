
import { Product, Testimonial } from './types';

export const COLORS = {
  black: '#000000',
  neonBlue: '#00D4FF',
  gold: '#FFD700',
  white: '#FFFFFF'
};

export const PRODUCTS: Product[] = [
  {
    id: 'nova-pro',
    name: 'Nova Pro',
    tagline: 'Professional Grade Sound',
    price: '₹14,999',
    description: 'Immerse yourself in studio-quality audio with our flagship over-ear headphones.',
    category: 'Over-Ear',
    specs: { driver: '45mm Titanium', battery: '50 Hours', anc: '45dB Active', weight: '250g' },
    color: '#00D4FF',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'echo-buds',
    name: 'Echo Buds',
    tagline: 'Pure Wireless Freedom',
    price: '₹4,499',
    description: 'Compact design, massive sound. The ultimate TWS experience for daily commuters.',
    category: 'TWS',
    specs: { driver: '10mm Dynamic', battery: '24 Hours', anc: 'Environmental', weight: '4.5g' },
    color: '#FFD700',
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'sonic-wave',
    name: 'Sonic Wave',
    tagline: 'Built for the Athlete',
    price: '₹2,999',
    description: 'Sweat-proof, flexible neckband designed for intense workouts and outdoor adventures.',
    category: 'Neckband',
    specs: { driver: '12mm Boosted', battery: '18 Hours', anc: 'Passive Isolation', weight: '35g' },
    color: '#FF3B30',
    imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'phantom-x',
    name: 'Phantom X',
    tagline: 'The Stealth Master',
    price: '₹18,999',
    description: 'Our most advanced noise cancellation technology in a sleek matte finish.',
    category: 'Over-Ear',
    specs: { driver: '40mm Hybrid', battery: '60 Hours', anc: '50dB Smart', weight: '270g' },
    color: '#1A1A1A',
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'aura-lite',
    name: 'Aura Lite',
    tagline: 'Style Meets Substance',
    price: '₹5,999',
    description: 'Fashion-forward earbuds that deliver surprisingly deep bass and crystal clear calls.',
    category: 'TWS',
    specs: { driver: '13mm LCP', battery: '30 Hours', anc: 'ENC Quad Mic', weight: '5g' },
    color: '#FFFFFF',
    imageUrl: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'titan-case',
    name: 'Titan Case',
    tagline: 'Armor for your Audio',
    price: '₹1,299',
    description: 'Rugged protection for your precious audio gear. Waterproof and shockproof.',
    category: 'Accessories',
    specs: { driver: 'N/A', battery: 'N/A', anc: 'N/A', weight: '120g' },
    color: '#34C759',
    imageUrl: 'https://images.unsplash.com/photo-1606220838315-056192d5e927?q=80&w=1000&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Aman Sharma",
    role: "Music Producer",
    content: "The Nova Pro is a game changer for my studio sessions. The frequency response is incredibly flat and honest.",
    avatar: "https://i.pravatar.cc/150?u=aman",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Daily Commuter",
    content: "Echo Buds stay in my ears even during my sprints for the metro. Noise cancellation is surprisingly effective!",
    avatar: "https://i.pravatar.cc/150?u=priya",
    rating: 5
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Fitness Enthusiast",
    content: "I've killed many headphones with sweat, but the Sonic Wave has survived 6 months of heavy lifting and cardio.",
    avatar: "https://i.pravatar.cc/150?u=vikram",
    rating: 4
  }
];
