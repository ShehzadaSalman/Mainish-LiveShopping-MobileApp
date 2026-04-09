import type { ImageSourcePropType } from 'react-native';

const headphonesImage: ImageSourcePropType = require('../../assets/headphones.png');

export type SubInterest = {
  id: string;
  name: string;
  following: string;
  badge?: 'Popular' | 'Trending';
};

export type Interest = {
  id: string;
  name: string;
  optionCount: number;
  image: ImageSourcePropType;
  cardGradient: readonly [string, string];
  heroGradient: readonly [string, string];
  subInterests: SubInterest[];
};

export const BUYER_INTERESTS: Interest[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    optionCount: 9,
    image: headphonesImage,
    cardGradient: ['#E0F5F3', '#C2EDE8'],
    heroGradient: ['#FFD6CC', '#FFF5F2'],
    subInterests: [
      { id: 'e1', name: 'Smartphones', following: '12M', badge: 'Popular' },
      { id: 'e2', name: 'Laptops & PCs', following: '8.5M' },
      { id: 'e3', name: 'Smart Home', following: '5M', badge: 'Trending' },
      { id: 'e4', name: 'Headphones', following: '4.1M', badge: 'Popular' },
      { id: 'e5', name: 'Cameras', following: '2.8M', badge: 'Popular' },
      { id: 'e6', name: 'Gaming', following: '9.3M', badge: 'Trending' },
      { id: 'e7', name: 'Wearables', following: '3.6M' },
      { id: 'e8', name: 'TV & Audio', following: '4.8M', badge: 'Popular' },
      { id: 'e9', name: 'Accessories', following: '6.2M' },
    ],
  },
  {
    id: 'fashion',
    name: "Women's Fashion",
    optionCount: 12,
    image: headphonesImage,
    cardGradient: ['#FFF3E0', '#FFECD0'],
    heroGradient: ['#FFC6A0', '#FFF8F0'],
    subInterests: [
      { id: 'f1', name: 'Dresses', following: '15M', badge: 'Popular' },
      { id: 'f2', name: 'Tops & Blouses', following: '10M' },
      { id: 'f3', name: 'Handbags', following: '8M', badge: 'Trending' },
      { id: 'f4', name: 'Shoes', following: '12M', badge: 'Popular' },
      { id: 'f5', name: 'Jewelry', following: '7M', badge: 'Popular' },
      { id: 'f6', name: 'Activewear', following: '9M', badge: 'Trending' },
      { id: 'f7', name: 'Swimwear', following: '4M' },
      { id: 'f8', name: 'Lingerie', following: '3.5M' },
      { id: 'f9', name: 'Outerwear', following: '5.2M', badge: 'Popular' },
      { id: 'f10', name: 'Accessories', following: '6.8M' },
      { id: 'f11', name: 'Plus Size', following: '4.4M', badge: 'Trending' },
      { id: 'f12', name: 'Vintage', following: '3.1M' },
    ],
  },
  {
    id: 'home',
    name: 'Home & Living',
    optionCount: 8,
    image: headphonesImage,
    cardGradient: ['#EEF2FF', '#E0E7FF'],
    heroGradient: ['#C7D2FE', '#F0F4FF'],
    subInterests: [
      { id: 'h1', name: 'Furniture', following: '6M', badge: 'Popular' },
      { id: 'h2', name: 'Kitchen', following: '8M', badge: 'Trending' },
      { id: 'h3', name: 'Decor', following: '11M', badge: 'Popular' },
      { id: 'h4', name: 'Bedding', following: '4M' },
      { id: 'h5', name: 'Storage & Org', following: '3.5M' },
      { id: 'h6', name: 'Lighting', following: '5.1M', badge: 'Trending' },
      { id: 'h7', name: 'Outdoor Living', following: '2.9M', badge: 'Popular' },
      { id: 'h8', name: 'Bath', following: '4.6M' },
    ],
  },
  {
    id: 'beauty',
    name: 'Beauty',
    optionCount: 10,
    image: headphonesImage,
    cardGradient: ['#FFF0F7', '#FFE4F0'],
    heroGradient: ['#FFC6E0', '#FFF5FB'],
    subInterests: [
      { id: 'b1', name: 'Skincare', following: '18M', badge: 'Popular' },
      { id: 'b2', name: 'Makeup', following: '22M', badge: 'Trending' },
      { id: 'b3', name: 'Hair Care', following: '14M', badge: 'Popular' },
      { id: 'b4', name: 'Fragrance', following: '9M' },
      { id: 'b5', name: 'Nail Care', following: '7M', badge: 'Popular' },
      { id: 'b6', name: 'Tools & Brushes', following: '5M' },
    ],
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    optionCount: 7,
    image: headphonesImage,
    cardGradient: ['#ECFDF5', '#D1FAE5'],
    heroGradient: ['#6EE7B7', '#F0FDF8'],
    subInterests: [
      { id: 's1', name: 'Running', following: '9M', badge: 'Popular' },
      { id: 's2', name: 'Yoga & Pilates', following: '7M', badge: 'Trending' },
      { id: 's3', name: 'Cycling', following: '5M' },
      { id: 's4', name: 'Camping', following: '4M', badge: 'Popular' },
      { id: 's5', name: 'Gym & Fitness', following: '11M', badge: 'Trending' },
      { id: 's6', name: 'Water Sports', following: '2.8M' },
      { id: 's7', name: 'Team Sports', following: '6.3M', badge: 'Popular' },
    ],
  },
  {
    id: 'kids',
    name: 'Kids & Baby',
    optionCount: 6,
    image: headphonesImage,
    cardGradient: ['#FFFBEB', '#FEF3C7'],
    heroGradient: ['#FCD34D', '#FFFDF0'],
    subInterests: [
      { id: 'k1', name: 'Toys & Games', following: '8M', badge: 'Popular' },
      { id: 'k2', name: 'Baby Essentials', following: '6M', badge: 'Trending' },
      { id: 'k3', name: "Kids' Clothing", following: '5M', badge: 'Popular' },
      { id: 'k4', name: 'Educational', following: '3M' },
      { id: 'k5', name: 'Nursery', following: '2.4M' },
      { id: 'k6', name: 'Outdoor Play', following: '3.7M', badge: 'Trending' },
    ],
  },
  {
    id: 'food',
    name: 'Food & Grocery',
    optionCount: 8,
    image: headphonesImage,
    cardGradient: ['#FFF7ED', '#FFEDD5'],
    heroGradient: ['#FDBA74', '#FFFBF5'],
    subInterests: [
      { id: 'g1', name: 'Organic Foods', following: '7M', badge: 'Popular' },
      { id: 'g2', name: 'Snacks', following: '11M', badge: 'Trending' },
      { id: 'g3', name: 'Beverages', following: '9M', badge: 'Popular' },
      { id: 'g4', name: 'Health Foods', following: '5M' },
      { id: 'g5', name: 'International', following: '4.2M', badge: 'Trending' },
      { id: 'g6', name: 'Baking', following: '6.1M', badge: 'Popular' },
      { id: 'g7', name: 'Coffee & Tea', following: '8.3M' },
      { id: 'g8', name: 'Meal Kits', following: '3.9M' },
    ],
  },
  {
    id: 'pets',
    name: 'Pets',
    optionCount: 5,
    image: headphonesImage,
    cardGradient: ['#F0FDF4', '#DCFCE7'],
    heroGradient: ['#86EFAC', '#F5FFF8'],
    subInterests: [
      { id: 'p1', name: 'Dog Supplies', following: '10M', badge: 'Popular' },
      { id: 'p2', name: 'Cat Supplies', following: '9M', badge: 'Popular' },
      { id: 'p3', name: 'Pet Food', following: '6M', badge: 'Trending' },
      { id: 'p4', name: 'Pet Toys', following: '4M' },
      { id: 'p5', name: 'Grooming', following: '3.2M', badge: 'Popular' },
    ],
  },
];
