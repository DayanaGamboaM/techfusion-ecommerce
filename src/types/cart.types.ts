import { Product } from './product.types';

export interface CartItem {
  product:  Product;
  quantity: number;
}

export interface CartState {
  items:        CartItem[];
  addItem:      (product: Product, quantity: number) => void;
  removeItem:   (productId: string) => void;
  updateQty:    (productId: string, quantity: number) => void;
  clearCart:    () => void;
  totalItems:   () => number;
  totalPrice:   () => number;
}