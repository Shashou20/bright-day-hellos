import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-display text-2xl font-bold text-primary">
          Shashou <span className="font-script font-normal text-accent">Desser't</span>
        </Link>
        <Link to="/carrinho" className="relative flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          <ShoppingBag className="h-4 w-4" /> Carrinho
          {count > 0 && (
            <span className="rounded-full bg-accent px-2 text-xs text-accent-foreground">{count}</span>
          )}
        </Link>
      </div>
    </header>
  );
}
