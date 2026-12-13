"use client";
import { useState } from "react";

interface Booking { name: string; email: string; date: string; guests: number; note: string }
const empty: Booking = { name: "", email: "", date: "", guests: 2, note: "" };
const field = "mt-1 w-full rounded-xl border-2 border-roast/30 bg-white px-4 py-3";

export default function Reservation() {
  const [form, setForm] = useState<Booking>(empty);
  const [sent, setSent] = useState<Booking | null>(null);
  const set = <K extends keyof Booking>(k: K, v: Booking[K]) => setForm((f) => ({ ...f, [k]: v }));

  if (sent) {
    return (
      <section id="reserve" className="mx-auto max-w-2xl px-4" aria-live="polite">
        <div className="rounded-3xl bg-sage p-8 text-oat">
          <h2 className="text-3xl font-bold">Table reserved</h2>
          <p className="mt-3">Thank you, {sent.name}. We’ll see you {new Date(sent.date).toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" })} for {sent.guests} {sent.guests === 1 ? "guest" : "guests"}. A confirmation will go to {sent.email}.</p>
          <button type="button" className="btn-ghost mt-6" onClick={() => { setSent(null); setForm(empty); }}>Make another reservation</button>
        </div>
      </section>
    );
  }

  return (
    <section id="reserve" aria-labelledby="res-title" className="mx-auto max-w-2xl px-4">
      <h2 id="res-title" className="mb-6 text-4xl font-bold text-roast">Reserve a table</h2>
      <form onSubmit={(e) => { e.preventDefault(); setSent(form); }} className="grid gap-4 rounded-3xl bg-oat p-6 sm:grid-cols-2">
        <div><label htmlFor="name" className="font-semibold">Full name</label>
          <input id="name" required autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={field} /></div>
        <div><label htmlFor="email" className="font-semibold">Email</label>
          <input id="email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} className={field} /></div>
        <div><label htmlFor="date" className="font-semibold">Date and time</label>
          <input id="date" type="datetime-local" required value={form.date} onChange={(e) => set("date", e.target.value)} className={field} /></div>
        <div><label htmlFor="guests" className="font-semibold">Guests</label>
          <select id="guests" value={form.guests} onChange={(e) => set("guests", Number(e.target.value))} className={field}>
            {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
          </select></div>
        <div className="sm:col-span-2"><label htmlFor="note" className="font-semibold">Note (optional)</label>
          <textarea id="note" rows={3} value={form.note} onChange={(e) => set("note", e.target.value)} className={field} /></div>
        <button type="submit" className="btn-dark sm:col-span-2 !py-3 text-base">Reserve table</button>
      </form>
    </section>
  );
}
