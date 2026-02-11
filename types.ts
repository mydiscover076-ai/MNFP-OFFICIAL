
export enum ViewType {
  LOGIN = 'login',
  PIN = 'pin',
  MAIN = 'main'
}

export enum TabType {
  FEED = 'feed',
  SHOP = 'shop',
  CHAT = 'chat',
  ORDERS = 'orders'
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Order {
  id: string;
  status: 'In Transit' | 'Processing' | 'Delivered';
  date: string;
  total: number;
}
