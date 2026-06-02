import type { Coordinates } from '@/utils/geo';

export type ShopLocation = {
  id: string;
  label: string;
  address: string;
  coordinate: Coordinates;
};

export type HuntShop = {
  id: string;
  name: string;
  category: string;
  dealCount: number;
  discountLabel: string;
  details: string;
  logoUri: string;
  imageUri: string;
  phone: string;
  locations: ShopLocation[];
};

/** Default map center (campus area) when location is unavailable */
export const DEFAULT_MAP_CENTER: Coordinates = {
  latitude: 37.8719,
  longitude: -122.2585,
};

export const RADIUS_OPTIONS = [
  { label: '500 m', meters: 500 },
  { label: '1 km', meters: 1000 },
  { label: '2 km', meters: 2000 },
  { label: '5 km', meters: 5000 },
  { label: '10 km', meters: 10000 },
  { label: '15 km', meters: 15000 },
  { label: '25 km', meters: 25000 },
  { label: '50 km', meters: 50000 },
] as const;

export const HUNT_SHOPS: HuntShop[] = [
  {
    id: 'float-cafe',
    name: 'Float Cafe',
    category: 'Coffee',
    dealCount: 4,
    discountLabel: '50% OFF',
    details:
      'Half-price drinks for students with a valid campus ID. Valid Mon–Fri before 4pm. One redemption per day.',
    logoUri:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    phone: '+15105550101',
    locations: [
      {
        id: 'bancroft',
        label: 'Bancroft',
        address: '2480 Bancroft Way, Berkeley',
        coordinate: { latitude: 37.8728, longitude: -122.2598 },
      },
      {
        id: 'durant',
        label: 'Durant Ave',
        address: '2512 Durant Ave, Berkeley',
        coordinate: { latitude: 37.8732, longitude: -122.2568 },
      },
    ],
  },
  {
    id: 'campus-slice',
    name: 'Campus Slice',
    category: 'Food',
    dealCount: 3,
    discountLabel: 'BOGO',
    details:
      'Buy one slice, get one free. Show student ID at checkout. Dine-in only during lunch hours (11am–2pm).',
    logoUri:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    phone: '+15105550102',
    locations: [
      {
        id: 'telegraph',
        label: 'Telegraph',
        address: '2300 Telegraph Ave, Berkeley',
        coordinate: { latitude: 37.8712, longitude: -122.2571 },
      },
      {
        id: 'center-st',
        label: 'Center St',
        address: '2120 Center St, Berkeley',
        coordinate: { latitude: 37.8716, longitude: -122.2545 },
      },
    ],
  },
  {
    id: 'tabi-boba',
    name: 'Tabi Boba',
    category: 'Coffee',
    dealCount: 2,
    discountLabel: '20% OFF',
    details:
      '20% off any drink size. Student ID required. Cannot be combined with other offers.',
    logoUri:
      'https://images.unsplash.com/photo-1525385133511-4a7b7e46de02?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1525385133511-4a7b7e46de02?w=800&q=80',
    phone: '+15105550103',
    locations: [
      {
        id: 'durant',
        label: 'Durant',
        address: '2518 Durant Ave, Berkeley',
        coordinate: { latitude: 37.8735, longitude: -122.2562 },
      },
      {
        id: 'shattuck',
        label: 'Shattuck',
        address: '2128 Shattuck Ave, Berkeley',
        coordinate: { latitude: 37.874, longitude: -122.2682 },
      },
      {
        id: 'downtown',
        label: 'Downtown',
        address: '1800 University Ave, Berkeley',
        coordinate: { latitude: 37.871, longitude: -122.2705 },
      },
    ],
  },
  {
    id: 'iron-gym',
    name: 'Iron Gym',
    category: 'Fitness',
    dealCount: 1,
    discountLabel: '30% OFF',
    details:
      'Student membership at 30% off the standard monthly rate. Bring enrollment verification on first visit.',
    logoUri:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    phone: '+15105550104',
    locations: [
      {
        id: 'san-pablo',
        label: 'San Pablo',
        address: '1800 San Pablo Ave, Berkeley',
        coordinate: { latitude: 37.8701, longitude: -122.2608 },
      },
    ],
  },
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
  {
    id: 'study-hub',
    name: 'Study Hub Co.',
    category: 'Study',
    dealCount: 2,
    discountLabel: 'FREE HR',
    details:
      'First hour free in private study rooms for students. Book through the app or walk in before 3pm.',
    logoUri:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=128&h=128&fit=crop',
    imageUri:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    phone: '+15105550108',
    locations: [
      {
        id: 'ridge',
        label: 'Ridge Rd',
        address: '2400 Ridge Rd, Berkeley',
        coordinate: { latitude: 37.8688, longitude: -122.2592 },
      },
    ],
  },
];

export function getShopById(id: string): HuntShop | undefined {
  return HUNT_SHOPS.find((shop) => shop.id === id);
}
