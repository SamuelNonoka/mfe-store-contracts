import { CartStoreImpl } from "./CartStore";
import type { CartState, ICartStore } from "./Contract.types";

export type * from "./Contract.types";

// contrato que todo remote implementa
export type MountProps = { store: ICartStore };
export type MountFn = (el: HTMLElement, props: MountProps) => () => void;

// eventos versionados
export const CART_EVENTS = {
  itemAdded: "cart:item-added:v1",
  checkoutRequested: "cart:checkout-requested:v1",
} as const;

export const CHECKOUT_EVENTS = {
  checkoutClosed: "checkout:checkoutClosed:v1",
} as const;

export function createCartStore(initial?: CartState): ICartStore {
  return new CartStoreImpl(initial);
}
