import type { BrandGradientKey } from '@/constants/brand';

export type PromoSlide = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  gradient: BrandGradientKey;
};

export type Category = {
  id: string;
  label: string;
  emoji: string;
  color: string;
};

export type Offer = {
  id: string;
  name: string;
  category: string;
  dealCount: number;
  discountLabel: string;
  details: string;
  logoUri: string;
  imageUri: string;
  phone?: string;
  locations?: {
    id: string;
    label: string;
    address: string;
    coordinate: {
      latitude: number;
      longitude: number;
    };
  }[];
};

export const PROMO_SLIDES: PromoSlide[] = [
  {
    id: '1',
    title: '20% OFF',
    subtitle: 'Tabi Boba — student ID required',
    cta: 'Redeem now',
    gradient: 'hero',
  },
  {
    id: '2',
    title: 'Buy 1 Get 1',
    subtitle: 'Campus Pizza — lunch hours only',
    cta: 'View deal',
    gradient: 'card',
  },
  {
    id: '3',
    title: 'Free pastry',
    subtitle: 'With any large coffee at Float Cafe',
    cta: 'Save offer',
    gradient: 'banner',
  },
];

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food', emoji: '🍕', color: '#DDD6FE' },
  { id: 'coffee', label: 'Coffee', emoji: '☕', color: '#E9D5FF' },
  { id: 'study', label: 'Study', emoji: '📚', color: '#C4B5FD' },
  { id: 'fitness', label: 'Fitness', emoji: '💪', color: '#EDE9FE' },
  { id: 'fashion', label: 'Fashion', emoji: '👟', color: '#F3E8FF' },
  { id: 'tech', label: 'Tech', emoji: '💻', color: '#E0E7FF' },
];

export const TRENDING_OFFERS: Offer[] = [
  {
    id: 'page-one',
    name: 'Page One Books',
    category: 'Study',
    dealCount: 2,
    discountLabel: '15% OFF',
    details:
      '15% off textbooks and study guides. Present student ID at register. Excludes sale items.',
    logoUri:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80',
    phone: '+15105550105',
    locations: [
      {
        id: 'main',
        label: 'Main store',
        address: '2430 Bancroft Way, Berkeley',
        coordinate: { latitude: 37.8695, longitude: -122.2578 },
      },
      {
        id: 'south',
        label: 'South campus',
        address: '2460 Telegraph Ave, Berkeley',
        coordinate: { latitude: 37.8682, longitude: -122.2588 },
      },
    ],
  },
  {
    id: 'campus-threads',
    name: 'Campus Threads',
    category: 'Fashion',
    dealCount: 5,
    discountLabel: '30% OFF',
    details:
      '30% off hoodies and tees. In-store only. One item per student per week.',
    logoUri:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
    phone: '+15105550106',
    locations: [
      {
        id: 'telegraph',
        label: 'Telegraph',
        address: '2560 Telegraph Ave, Berkeley',
        coordinate: { latitude: 37.8742, longitude: -122.2615 },
      },
      {
        id: 'solano',
        label: 'Solano Ave',
        address: '1845 Solano Ave, Berkeley',
        coordinate: { latitude: 37.891, longitude: -122.277 },
      },
    ],
  },
  {
    id: 'byte-bites',
    name: 'Byte Bites',
    category: 'Food',
    dealCount: 6,
    discountLabel: '$8 COMBO',
    details:
      'Student lunch combo: main + drink for $8. Available 11:30am–2:30pm weekdays.',
    logoUri:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
    phone: '+15105550107',
    locations: [
      {
        id: 'center',
        label: 'Center St',
        address: '2121 Center St, Berkeley',
        coordinate: { latitude: 37.872, longitude: -122.255 },
      },
      {
        id: 'oxford',
        label: 'Oxford St',
        address: '2301 Oxford St, Berkeley',
        coordinate: { latitude: 37.8738, longitude: -122.265 },
      },
    ],
  },
];
