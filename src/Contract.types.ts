export type Product = {
  id: string;
  name: string;
  price: number;
};

export interface ICartStore {
  get(): CartState;
  subscribe(listener: () => void): () => void;
  add(product: Product): void;
  remove(id: string): void;
  clear(): void;
}

export type CartItem = Product & { qty: number };
export type CartState = { items: CartItem[] };
