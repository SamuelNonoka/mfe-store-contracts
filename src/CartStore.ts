import { CART_EVENTS } from ".";
import { CartState, ICartStore, Product } from "./Contract.types";

export class CartStoreImpl implements ICartStore {
  private state: CartState;
  private readonly listeners = new Set<() => void>();

  constructor(initial: CartState = { items: [] }) {
    this.state = initial;
  }

  private set(next: CartState) {
    this.state = next; // sempre um objeto novo (imutável)
    this.listeners.forEach((l) => l());
  }

  // arrow functions mantêm o `this` vinculado mesmo quando o método é
  // passado solto (ex.: useSyncExternalStore(store.subscribe, store.get))
  get = (): CartState => this.state;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  add = (product: Product): void => {
    const exists = this.state.items.some((i) => i.id === product.id);
    const items = exists
      ? this.state.items.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        )
      : [...this.state.items, { ...product, qty: 1 }];
    this.set({ items });
    window.dispatchEvent(
      new CustomEvent(CART_EVENTS.itemAdded, { detail: product }),
    );
  };

  remove = (id: string): void => {
    this.set({ items: this.state.items.filter((i) => i.id !== id) });
  };

  clear = (): void => {
    this.set({ items: [] });
  };
}
