"use client";
import { useMemo, useState } from "react";
import { categories, menu, type Category, type MenuItem } from "@/data/menu";
import CupArt from "./CupArt";

type Filter = "All" | Category;
type Basket = Record<number, number>;

interface ItemCardProps { item: MenuItem; open: boolean; onToggle: () => void; onAdd: () => void }

function ItemCard({ item, open, onToggle, onAdd }: ItemCardProps) {
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-espresso/10">
      <div className="h-36 w-full"><CupArt color={item.color} label={`${item.name} illustration`} /></div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-bold">{item.name}</h3>
          <span className="font-bold text-fig">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-sm text-espresso/80">{item.description}</p>
        <button type="button" onClick={onToggle} aria-expanded={open} className="self-start text-sm font-semibold text-roast underline underline-offset-4 hover:text-fig focus-visible:ring-2 focus-visible:ring-saffron">
          {open ? "Hide ingredients" : "View ingredients"}
        </button>
        {open && <p className="rounded-xl bg-oat p-3 text-sm">{item.ingredients.join(", ")}</p>}
        <button type="button" onClick={onAdd} className="btn-dark mt-auto self-start">Add to basket</button>
      </div>
    </li>
  );
}

export default function MenuSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<number | null>(null);
  const [basket, setBasket] = useState<Basket>({});

  const items = useMemo(() => menu.filter((m) => filter === "All" || m.category === filter), [filter]);
  const lines = menu.filter((m) => basket[m.id]);
  const count = lines.reduce((s, m) => s + basket[m.id], 0);
  const total = lines.reduce((s, m) => s + basket[m.id] * m.price, 0);
  const change = (id: number, d: number) =>
    setBasket((b) => { const n = { ...b, [id]: (b[id] ?? 0) + d }; if (n[id] <= 0) delete n[id]; return n; });

  return (
    <section id="menu" aria-labelledby="menu-title" className="mx-auto max-w-6xl px-4">
      <h2 id="menu-title" className="mb-6 text-4xl font-bold text-roast">Menu</h2>
      <div role="group" aria-label="Filter by category" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:ring-4 focus-visible:ring-saffron ${filter === c ? "bg-espresso text-oat" : "bg-oat text-roast hover:bg-saffron/60"}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="menu-grid grid gap-5 sm:grid-cols-2 xl:grid-cols-3 lg:max-xl:grid-cols-2">
          {items.map((i) => (
            <ItemCard key={i.id} item={i} open={openId === i.id}
              onToggle={() => setOpenId(openId === i.id ? null : i.id)} onAdd={() => change(i.id, 1)} />
          ))}
        </ul>

        <aside aria-label="Demonstration basket" className="h-fit rounded-3xl bg-espresso p-6 text-oat lg:sticky lg:top-20">
          <h3 className="text-2xl font-bold">Basket <span aria-live="polite" className="ml-1 rounded-full bg-saffron px-2 py-0.5 text-sm text-espresso">{count}</span></h3>
          {lines.length === 0 ? (
            <p className="mt-3 text-sm text-oat/80">Your basket is empty. Add a drink or a pastry.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {lines.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-2 text-sm">
                  <span>{m.name}</span>
                  <span className="flex items-center gap-2">
                    <button type="button" aria-label={`Remove one ${m.name}`} onClick={() => change(m.id, -1)} className="h-8 w-8 rounded-full bg-oat text-espresso hover:bg-saffron focus-visible:ring-2 focus-visible:ring-saffron">−</button>
                    <span className="w-4 text-center">{basket[m.id]}</span>
                    <button type="button" aria-label={`Add one ${m.name}`} onClick={() => change(m.id, 1)} className="h-8 w-8 rounded-full bg-oat text-espresso hover:bg-saffron focus-visible:ring-2 focus-visible:ring-saffron">+</button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-5 flex justify-between border-t border-oat/30 pt-4 font-bold"><span>Total</span><span>${total.toFixed(2)}</span></p>
          {count > 0 && <button type="button" onClick={() => setBasket({})} className="btn-ghost mt-4 w-full !py-2 text-sm">Clear basket</button>}
          <p className="mt-3 text-xs text-oat/60">Demonstration only: no payment is taken.</p>
        </aside>
      </div>
    </section>
  );
}
