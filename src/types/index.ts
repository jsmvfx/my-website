export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  inStock: boolean;
  prescription: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: Customer;
  total: number;
  paymentMethod: 'cod' | 'upi';
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface HealthTip {
  id: string;
  title: string;
  content: string;
  image: string;
  category: string;
}