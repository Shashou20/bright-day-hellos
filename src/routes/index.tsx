import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import hero from "@/assets/hero-doces.jpg";
import { brl, products } from "@/lib/products";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shashou Desser't — Doces artesanais" },
      { name: "description", content: "Brigadeiros, bolos, brownies e sobremesas artesanais. Peça online." },
      { property: "og:title", content: "Shashou Desser't — Doces artesanais" },
      { property: "og:description", content: "Brigadeiros, bolos, brownies e sobremesas artesanais. Peça online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { add } = useCart();
  return (
    <main>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Mesa de doces artesanais" width={1600} height={912} fetchPriority="high" className="h-[520px] w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-end">
          <div className="mr-6 max-w-md text-right md:mr-24">
            <p className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">Doces artesanais</p>
            <h1 className="font-display text-5xl font-black text-primary uppercase md:text-7xl">Shashou</h1>
            <p className="-mt-3 font-script text-5xl text-accent md:text-6xl">Desser't</p>
            <a href="#catalogo" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Ver catálogo</a>
          </div>
        </div>
      </section>

      <section id="catalogo" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center font-display text-4xl font-bold text-primary">Nosso catálogo</h2>
        <p className="mt-2 text-center font-script text-3xl text-accent">feito com carinho</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl bg-card shadow-sm">
              <img src={p.image} alt={p.name} width={816} height={816} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{brl(p.price)}</span>
                  <button
                    onClick={() => { add(p.id); toast.success(`${p.name} no carrinho`); }}
                    className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
