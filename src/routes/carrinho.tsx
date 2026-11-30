import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { brl, products, WHATSAPP_NUMBER } from "@/lib/products";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/carrinho")({
  head: () => ({
    meta: [
      { title: "Carrinho — Shashou Desser't" },
      { name: "description", content: "Revise seu pedido e finalize pelo WhatsApp." },
      { property: "og:title", content: "Carrinho — Shashou Desser't" },
      { property: "og:description", content: "Revise seu pedido e finalize pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { cart, setQty, total, clear } = useCart();
  const [form, setForm] = useState({ nome: "", telefone: "", endereco: "", entrega: "Entrega" });
  const items = Object.entries(cart).flatMap(([id, q]) => {
    const p = products.find((x) => x.id === id);
    return p ? [{ ...p, q }] : [];
  });

  const finalizar = (e: FormEvent) => {
    e.preventDefault();
    const linhas = items.map((i) => `• ${i.q}x ${i.name} — ${brl(i.price * i.q)}`).join("\n");
    const msg = `Olá! Quero fazer um pedido na Shashou Desser't:\n\n${linhas}\n\nTotal: ${brl(total)}\n\nNome: ${form.nome}\nTelefone: ${form.telefone}\n${form.entrega}${form.entrega === "Entrega" ? `: ${form.endereco}` : ""}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    clear();
  };

  if (items.length === 0)
    return (
      <main className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-4xl font-bold text-primary">Seu carrinho está vazio</h1>
        <Link to="/" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Ver doces</Link>
      </main>
    );

  const input = "w-full rounded-lg border border-input bg-card px-3 py-2";
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_380px]">
      <section>
        <h1 className="font-display text-4xl font-bold text-primary">Carrinho</h1>
        <ul className="mt-6 space-y-4">
          {items.map((i) => (
            <li key={i.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 rounded-xl bg-card p-3">
              <img src={i.image} alt={i.name} width={64} height={64} className="h-16 w-16 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{i.name}</p>
                <p className="text-sm text-muted-foreground">{brl(i.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button aria-label="Diminuir" onClick={() => setQty(i.id, i.q - 1)} className="rounded-full bg-secondary p-1"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center">{i.q}</span>
                <button aria-label="Aumentar" onClick={() => setQty(i.id, i.q + 1)} className="rounded-full bg-secondary p-1"><Plus className="h-4 w-4" /></button>
                <button aria-label="Remover" onClick={() => setQty(i.id, 0)} className="ml-2 text-destructive"><Trash2 className="h-4 w-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <form onSubmit={finalizar} className="h-fit space-y-3 rounded-2xl bg-card p-6 shadow-sm">
        <h2 className="font-display text-2xl font-bold">Finalizar pedido</h2>
        <input required placeholder="Seu nome" aria-label="Seu nome" className={input} value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        <input required placeholder="Telefone" aria-label="Telefone" className={input} value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
        <select aria-label="Forma de recebimento" className={input} value={form.entrega} onChange={(e) => setForm({ ...form, entrega: e.target.value })}>
          <option>Entrega</option>
          <option>Retirada</option>
        </select>
        {form.entrega === "Entrega" && (
          <input required placeholder="Endereço completo" aria-label="Endereço" className={input} value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} />
        )}
        <div className="flex justify-between border-t border-border pt-3 text-lg font-bold">
          <span>Total</span><span className="text-primary">{brl(total)}</span>
        </div>
        <button type="submit" className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground">Enviar pedido pelo WhatsApp</button>
      </form>
    </main>
  );
}
