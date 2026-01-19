// ============================================
// Girikand Travels - Type Definitions
// All TypeScript interfaces defined here
// ============================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  tourCount: number;
  featured?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export interface Tour {
  id: string;
  title: string;
  destination: string;
  image: string;
  duration: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  highlights: string[];
  type: 'group' | 'customized' | 'honeymoon' | 'adventure' | 'pilgrimage';
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  content: string;
  rating: number;
  tour: string;
  date: string;
}

export interface TrustBadge {
  id: string;
  icon: string;
  title: string;
  description: string;
  stat?: string;
}

export interface OfferCategory {
  id: string;
  name: string;
  icon: string;
  offers: Offer[];
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface ContactInfo {
  city: string;
  address: string;
  phone: string;
  email: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface SearchSuggestion {
  type: 'destination' | 'tour' | 'category';
  label: string;
  href: string;
}
