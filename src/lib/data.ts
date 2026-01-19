// ============================================
// Girikand Travels - Mock Data
// All mock data for the application
// ============================================

import type {
  NavItem,
  Destination,
  Tour,
  Testimonial,
  TrustBadge,
  OfferCategory,
  FooterSection,
  ContactInfo,
  TeamMember,
  Milestone,
  SocialLink,
} from './types';

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Tours',
    href: '/tours',
    children: [
      { label: 'International Tours', href: '/tours?type=international' },
      { label: 'Domestic Tours', href: '/tours?type=domestic' },
      { label: 'Group Tours', href: '/tours?type=group' },
      { label: 'Customized Tours', href: '/tours?type=customized' },
    ],
  },
  { label: 'Group Tours', href: '/tours?type=group' },
  { label: 'Customized Tours', href: '/tours?type=customized' },
  { label: 'MICE', href: '/mice' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Europe',
    country: 'Multiple Countries',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80',
    tourCount: 25,
    featured: true,
    size: 'large',
  },
  {
    id: '2',
    name: 'Kerala',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
    tourCount: 18,
    featured: true,
    size: 'medium',
  },
  {
    id: '3',
    name: 'Rajasthan',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80',
    tourCount: 15,
    featured: true,
    size: 'medium',
  },
  {
    id: '4',
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    tourCount: 12,
    featured: true,
    size: 'small',
  },
  {
    id: '5',
    name: 'Bhutan',
    country: 'Bhutan',
    image: 'https://images.unsplash.com/photo-1553856622-d1b352e9a211?w=800&q=80',
    tourCount: 8,
    featured: true,
    size: 'small',
  },
  {
    id: '6',
    name: 'Andaman',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    tourCount: 10,
    featured: true,
    size: 'small',
  },
  {
    id: '7',
    name: 'Thailand',
    country: 'Thailand',
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80',
    tourCount: 14,
    featured: true,
    size: 'medium',
  },
  {
    id: '8',
    name: 'Singapore',
    country: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80',
    tourCount: 9,
    featured: true,
    size: 'small',
  },
];

export const tours: Tour[] = [
  {
    id: '1',
    title: 'Enchanting Europe: 10 Countries Tour',
    destination: 'Europe',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80',
    duration: '15 Days / 14 Nights',
    price: 189999,
    originalPrice: 219999,
    discount: 15,
    rating: 4.9,
    reviewCount: 342,
    highlights: ['Paris', 'Swiss Alps', 'Venice', 'Rome'],
    type: 'group',
    featured: true,
  },
  {
    id: '2',
    title: 'Kerala Backwaters & Hills',
    destination: 'Kerala',
    image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800&q=80',
    duration: '6 Days / 5 Nights',
    price: 32999,
    originalPrice: 38999,
    discount: 15,
    rating: 4.8,
    reviewCount: 256,
    highlights: ['Munnar', 'Alleppey', 'Kumarakom', 'Thekkady'],
    type: 'group',
    featured: true,
  },
  {
    id: '3',
    title: 'Royal Rajasthan Heritage Tour',
    destination: 'Rajasthan',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
    duration: '8 Days / 7 Nights',
    price: 45999,
    originalPrice: 52999,
    discount: 13,
    rating: 4.7,
    reviewCount: 189,
    highlights: ['Jaipur', 'Jodhpur', 'Udaipur', 'Jaisalmer'],
    type: 'group',
    featured: true,
  },
  {
    id: '4',
    title: 'Dubai Extravaganza',
    destination: 'Dubai',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
    duration: '5 Days / 4 Nights',
    price: 54999,
    originalPrice: 64999,
    discount: 15,
    rating: 4.8,
    reviewCount: 423,
    highlights: ['Burj Khalifa', 'Desert Safari', 'Dubai Mall', 'Palm Jumeirah'],
    type: 'group',
    featured: true,
  },
  {
    id: '5',
    title: 'Mystical Bhutan Discovery',
    destination: 'Bhutan',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
    duration: '7 Days / 6 Nights',
    price: 62999,
    rating: 4.9,
    reviewCount: 98,
    highlights: ['Paro', 'Thimphu', 'Tiger Nest', 'Punakha'],
    type: 'customized',
    featured: true,
  },
  {
    id: '6',
    title: 'Andaman Beach Paradise',
    destination: 'Andaman',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80',
    duration: '6 Days / 5 Nights',
    price: 38999,
    originalPrice: 44999,
    discount: 13,
    rating: 4.7,
    reviewCount: 167,
    highlights: ['Havelock', 'Neil Island', 'Ross Island', 'Radhanagar Beach'],
    type: 'honeymoon',
    featured: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Pune',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    content: 'Our Europe tour was absolutely magical! Every detail was perfectly planned. The hotels, transportation, and guides were all top-notch. Girikand made our dream vacation a reality.',
    rating: 5,
    tour: 'Enchanting Europe Tour',
    date: 'December 2024',
  },
  {
    id: '2',
    name: 'Rajesh Patel',
    location: 'Mumbai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    content: 'The Kerala backwaters trip was serene and beautiful. The houseboat experience was unforgettable. Highly recommend Girikand for their attention to detail and customer service.',
    rating: 5,
    tour: 'Kerala Backwaters Tour',
    date: 'November 2024',
  },
  {
    id: '3',
    name: 'Anita Desai',
    location: 'Nagpur',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    content: 'Our family trip to Rajasthan was amazing! Kids loved the palace visits and camel safari. Girikand team handled everything professionally. Will definitely travel with them again.',
    rating: 5,
    tour: 'Royal Rajasthan Tour',
    date: 'October 2024',
  },
  {
    id: '4',
    name: 'Vikram Singh',
    location: 'Delhi',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    content: 'Dubai trip exceeded all expectations! The desert safari was thrilling and the city tour was well-organized. Great value for money with Girikand.',
    rating: 5,
    tour: 'Dubai Extravaganza',
    date: 'September 2024',
  },
];

export const trustBadges: TrustBadge[] = [
  {
    id: '1',
    icon: 'Calendar',
    title: '15+ Years Experience',
    description: 'Trusted by thousands of travelers since 2008',
    stat: '15+',
  },
  {
    id: '2',
    icon: 'Users',
    title: '50,000+ Happy Travelers',
    description: 'Creating memories for families worldwide',
    stat: '50K+',
  },
  {
    id: '3',
    icon: 'MapPin',
    title: '100+ Destinations',
    description: 'Curated experiences across the globe',
    stat: '100+',
  },
  {
    id: '4',
    icon: 'Award',
    title: 'Award Winning Service',
    description: 'Recognized for excellence in tourism',
    stat: '25+',
  },
];

export const offerCategories: OfferCategory[] = [
  {
    id: '1',
    name: 'International Tours',
    icon: 'Plane',
    offers: [
      {
        id: '1',
        title: 'Europe Early Bird',
        description: 'Book 60 days in advance and save big',
        discount: '20% OFF',
        validUntil: '31 March 2026',
      },
      {
        id: '2',
        title: 'Dubai Summer Special',
        description: 'Exclusive rates for summer departures',
        discount: '15% OFF',
        validUntil: '30 April 2026',
      },
    ],
  },
  {
    id: '2',
    name: 'Domestic Tours',
    icon: 'Train',
    offers: [
      {
        id: '3',
        title: 'Kerala Monsoon Magic',
        description: 'Experience the beauty of Kerala in monsoon',
        discount: '25% OFF',
        validUntil: '31 August 2026',
      },
      {
        id: '4',
        title: 'Rajasthan Winter Fest',
        description: 'Best time to explore the royal state',
        discount: '18% OFF',
        validUntil: '28 February 2026',
      },
    ],
  },
  {
    id: '3',
    name: 'Honeymoon Packages',
    icon: 'Heart',
    offers: [
      {
        id: '5',
        title: 'Romantic Andaman',
        description: 'Perfect beach honeymoon getaway',
        discount: '22% OFF',
        validUntil: '30 June 2026',
      },
    ],
  },
];

export const footerSections: FooterSection[] = [
  {
    title: 'Quick Links',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Tours', href: '/tours' },
      { label: 'Group Tours', href: '/tours?type=group' },
      { label: 'Customized Tours', href: '/tours?type=customized' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Popular Destinations',
    links: [
      { label: 'Europe Tours', href: '/tours?destination=europe' },
      { label: 'Kerala Packages', href: '/tours?destination=kerala' },
      { label: 'Rajasthan Tours', href: '/tours?destination=rajasthan' },
      { label: 'Dubai Packages', href: '/tours?destination=dubai' },
      { label: 'Andaman Holidays', href: '/tours?destination=andaman' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQs', href: '/faq' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Cancellation Policy', href: '/cancellation' },
      { label: 'Payment Options', href: '/payment' },
    ],
  },
];

export const contactInfo: ContactInfo[] = [
  {
    city: 'Pune (Head Office)',
    address: '123 MG Road, Camp, Pune - 411001',
    phone: '+91 20 1234 5678',
    email: 'pune@girikandtravels.com',
  },
  {
    city: 'Mumbai',
    address: '456 Linking Road, Bandra West, Mumbai - 400050',
    phone: '+91 22 9876 5432',
    email: 'mumbai@girikandtravels.com',
  },
  {
    city: 'Nagpur',
    address: '789 Civil Lines, Nagpur - 440001',
    phone: '+91 712 234 5678',
    email: 'nagpur@girikandtravels.com',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sunil Kulkarni',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: 'With over 20 years in the travel industry, Sunil founded Girikand with a vision to make travel accessible and memorable.',
  },
  {
    id: '2',
    name: 'Meera Joshi',
    role: 'Operations Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'Meera ensures every tour runs smoothly with her meticulous planning and 15 years of operational expertise.',
  },
  {
    id: '3',
    name: 'Amit Deshmukh',
    role: 'Head of Sales',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Amit leads our sales team with passion, helping travelers find their perfect vacation packages.',
  },
];

export const milestones: Milestone[] = [
  {
    year: '2008',
    title: 'Company Founded',
    description: 'Started as a small travel agency in Pune with a dream to serve travelers.',
  },
  {
    year: '2012',
    title: 'Expanded to Mumbai',
    description: 'Opened our first branch office in Mumbai to serve the metro region.',
  },
  {
    year: '2015',
    title: '10,000 Happy Travelers',
    description: 'Reached a milestone of serving 10,000 satisfied customers.',
  },
  {
    year: '2018',
    title: 'International Operations',
    description: 'Started offering comprehensive international tour packages.',
  },
  {
    year: '2022',
    title: 'Digital Transformation',
    description: 'Launched online booking platform for seamless travel planning.',
  },
  {
    year: '2024',
    title: '50,000+ Travelers',
    description: 'Celebrating 50,000+ happy travelers and counting.',
  },
];

export const socialLinks: SocialLink[] = [
  { platform: 'Facebook', href: 'https://facebook.com/girikandtravels', icon: 'Facebook' },
  { platform: 'Instagram', href: 'https://instagram.com/girikandtravels', icon: 'Instagram' },
  { platform: 'Twitter', href: 'https://twitter.com/girikandtravels', icon: 'Twitter' },
  { platform: 'YouTube', href: 'https://youtube.com/girikandtravels', icon: 'Youtube' },
  { platform: 'LinkedIn', href: 'https://linkedin.com/company/girikandtravels', icon: 'Linkedin' },
];

export const heroSearchSuggestions = [
  'Europe Tour Packages',
  'Kerala Backwaters',
  'Dubai Holiday',
  'Rajasthan Heritage',
  'Honeymoon Packages',
];
