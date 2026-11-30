import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products } from "./products";

type Cart = Record<string, number>;
type Ctx = {
  cart: Cart;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};
const CartContext = createContext<Ctx | null>(null);
const KEY = "shashou-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setCart(JSON.parse(raw) as Cart);
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(cart));
  }, [cart, loaded]);

  const setQty = (id: string, qty: number) =>
    setCart((c) => {
      const n = { ...c };
      if (qty <= 0) delete n[id];
      else n[id] = qty;
      return n;
    });
  const add = (id: string) => setQty(id, (cart[id] ?? 0) + 1);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce(
    (a, [id, q]) => a + (products.find((p) => p.id === id)?.price ?? 0) * q,
    0,
  );
  return (
    <CartContext.Provider value={{ cart, add, setQty, clear: () => setCart({}), count, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
