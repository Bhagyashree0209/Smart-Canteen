import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type User = {
  uid: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatarId: string;
};

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Drinks' | 'Desserts';
  availability: boolean;
  imageId: string;
};

export type OrderItem = {
  menuId: string;
  name: string;
  qty: number;
  price: number;
};

export type OrderStatus = 'Pending' | 'Preparing' | 'Ready for Pickup' | 'Completed' | 'Cancelled';

export type Order = {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMode: 'Cash' | 'UPI';
  status: OrderStatus;
  timestamp: string;
};

export const users: User[] = [
  {
    uid: 'user123',
    name: 'College Student',
    email: 'user@example.com',
    role: 'user',
    avatarId: 'user-avatar-1',
  },
  {
    uid: 'admin123',
    name: 'Canteen Admin',
    email: 'admin@example.com',
    role: 'admin',
    avatarId: 'admin-avatar',
  },
];

export const menuItems: MenuItem[] = [
  { id: 'menu1', name: 'Pancakes', price: 80, category: 'Breakfast', availability: true, imageId: 'breakfast-1' },
  { id: 'menu2', name: 'Idli Sambar', price: 50, category: 'Breakfast', availability: true, imageId: 'breakfast-2' },
  { id: 'menu3', name: 'Veg Biryani', price: 120, category: 'Lunch', availability: true, imageId: 'lunch-1' },
  { id: 'menu4', name: 'Paneer Masala & Naan', price: 150, category: 'Lunch', availability: true, imageId: 'lunch-2' },
  { id: 'menu5', name: 'Samosa (2 pcs)', price: 30, category: 'Snacks', availability: true, imageId: 'snacks-1' },
  { id: 'menu6', name: 'French Fries', price: 60, category: 'Snacks', availability: false, imageId: 'snacks-2' },
  { id: 'menu7', name: 'Lime Soda', price: 40, category: 'Drinks', availability: true, imageId: 'drinks-1' },
  { id: 'menu8', name: 'Masala Chai', price: 20, category: 'Drinks', availability: true, imageId: 'drinks-2' },
  { id: 'menu9', name: 'Gulab Jamun (2 pcs)', price: 40, category: 'Desserts', availability: true, imageId: 'desserts-1' },
  { id: 'menu10', name: 'Chocolate Brownie', price: 90, category: 'Desserts', availability: true, imageId: 'desserts-2' },
];

export const orders: Order[] = [
  {
    id: 'order1',
    userId: 'user123',
    items: [{ menuId: 'menu3', name: 'Veg Biryani', qty: 1, price: 120 }, { menuId: 'menu7', name: 'Lime Soda', qty: 1, price: 40 }],
    totalAmount: 160,
    paymentMode: 'UPI',
    status: 'Ready for Pickup',
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
  },
  {
    id: 'order2',
    userId: 'user123',
    items: [{ menuId: 'menu5', name: 'Samosa (2 pcs)', qty: 2, price: 30 }],
    totalAmount: 60,
    paymentMode: 'Cash',
    status: 'Preparing',
    timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
  },
  {
    id: 'order3',
    userId: 'anotherUser',
    items: [{ menuId: 'menu8', name: 'Masala Chai', qty: 2, price: 20 }],
    totalAmount: 40,
    paymentMode: 'Cash',
    status: 'Pending',
    timestamp: new Date(Date.now() - 1 * 60000).toISOString(),
  },
  {
    id: 'order4',
    userId: 'user123',
    items: [{ menuId: 'menu2', name: 'Idli Sambar', qty: 1, price: 50 }],
    totalAmount: 50,
    paymentMode: 'UPI',
    status: 'Completed',
    timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
  },
];

export const getImageById = (id: string): ImagePlaceholder | undefined => {
  return PlaceHolderImages.find(img => img.id === id);
}

export const getMenuItem = (id: string): MenuItem | undefined => {
  return menuItems.find(item => item.id === id);
}
