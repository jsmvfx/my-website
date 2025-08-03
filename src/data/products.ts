import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: 'Pain Relief',
    brand: 'Cipla',
    price: 25,
    originalPrice: 30,
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Effective pain relief and fever reducer. Safe for adults and children.',
    inStock: true,
    prescription: false,
    rating: 4.5,
    reviews: 128
  },
  {
    id: '2',
    name: 'Vitamin D3 Tablets',
    category: 'Vitamins',
    brand: 'Sun Pharma',
    price: 180,
    originalPrice: 220,
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Essential vitamin D3 supplement for bone health and immunity.',
    inStock: true,
    prescription: false,
    rating: 4.7,
    reviews: 89
  },
  {
    id: '3',
    name: 'Crocin Advance',
    category: 'Pain Relief',
    brand: 'GSK',
    price: 45,
    originalPrice: 50,
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fast acting pain relief with advanced formula.',
    inStock: true,
    prescription: false,
    rating: 4.3,
    reviews: 156
  },
  {
    id: '4',
    name: 'Omeprazole 20mg',
    category: 'Digestive Health',
    brand: 'Dr. Reddy\'s',
    price: 85,
    originalPrice: 95,
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Proton pump inhibitor for acid reflux and heartburn.',
    inStock: true,
    prescription: true,
    rating: 4.6,
    reviews: 67
  },
  {
    id: '5',
    name: 'Multivitamin Capsules',
    category: 'Vitamins',
    brand: 'Himalaya',
    price: 320,
    originalPrice: 380,
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Complete multivitamin and mineral supplement for daily health.',
    inStock: true,
    prescription: false,
    rating: 4.4,
    reviews: 203
  },
  {
    id: '6',
    name: 'Cetirizine 10mg',
    category: 'Allergy',
    brand: 'Cipla',
    price: 35,
    originalPrice: 40,
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Antihistamine for allergy relief and hay fever.',
    inStock: true,
    prescription: false,
    rating: 4.2,
    reviews: 94
  },
  {
    id: '7',
    name: 'Blood Pressure Monitor',
    category: 'Medical Devices',
    brand: 'Omron',
    price: 2850,
    originalPrice: 3200,
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Digital blood pressure monitor with memory function.',
    inStock: true,
    prescription: false,
    rating: 4.8,
    reviews: 45
  },
  {
    id: '8',
    name: 'Thermometer Digital',
    category: 'Medical Devices',
    brand: 'Dr. Morepen',
    price: 450,
    originalPrice: 550,
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fast and accurate digital thermometer for fever monitoring.',
    inStock: true,
    prescription: false,
    rating: 4.1,
    reviews: 78
  }
];

export const categories = [
  'All Categories',
  'Pain Relief',
  'Vitamins',
  'Digestive Health',
  'Allergy',
  'Medical Devices',
  'Skin Care',
  'Baby Care',
  'Diabetes Care'
];

export const brands = [
  'All Brands',
  'Cipla',
  'Sun Pharma',
  'GSK',
  'Dr. Reddy\'s',
  'Himalaya',
  'Omron',
  'Dr. Morepen'
];