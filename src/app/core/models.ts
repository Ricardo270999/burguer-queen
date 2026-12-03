export interface Category {
  _id: string;
  name: string;
  img?: string;
}

export interface ExtraOption {
  price: number;
  activate: boolean;
}

export interface ExtraProduct {
  name: string;
  img: string;
  options: ExtraOption[];
}

export interface ExtraGroup {
  products: ExtraProduct[];
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  img: string;
  extras?: ExtraGroup[];
  category: string;
  description?: string;
}

export interface User {
  _id: string;
  email: string;
  address: string;
}

export interface CartItem {
  quantity: number;
  product: Product; // copia del producto con los extras activados
}

export interface OrderPayload {
  products: CartItem[];
  user: User;
  address: string;
}

export interface OrderResult {
  id: string;
  total: number;
  date: string;
  items: CartItem[];
  address: string;
  simulated: boolean;
}
