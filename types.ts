export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  description: string;
  features: string[];
  image: string;
  category: 'kids' | 'elderly' | 'urban';
  colors: string[];
  sizes: number[];
  batteryLife: string;
}

export interface CartItem extends Product {
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

export enum Page {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  PRODUCTS = 'PRODUCTS',
  TECHNOLOGY = 'TECHNOLOGY',
  APP = 'APP',
  GLOBAL = 'GLOBAL',
  CONTACT = 'CONTACT',
  CART = 'CART'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}