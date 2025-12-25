
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  description: string;
  category: 'Over-Ear' | 'TWS' | 'Neckband' | 'Accessories';
  specs: {
    driver: string;
    battery: string;
    anc: string;
    weight: string;
  };
  color: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}
