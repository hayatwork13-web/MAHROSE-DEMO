export interface ServiceItem {
  id: string;
  name: string;
  category: 'bridal' | 'hair' | 'skin' | 'nails' | 'packages';
  price: string;
  duration: string;
  description: string;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  service: string;
}

export interface BridalPackage {
  id: string;
  name: string;
  price: string;
  tagline: string;
  includes: string[];
  isPopular?: boolean;
}
