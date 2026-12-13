const quotes = [
  { who: "Aigerim, designer", text: "The cardamom latte is the reason I work from here on Fridays." },
  { who: "Marat, teacher", text: "Warm, quiet and the croissants are still warm at 9." },
  { who: "Olga, student", text: "Fair prices, clear menu, and friendly staff." },
];

export default function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="rev-title" className="mx-auto max-w-6xl px-4">
      <h2 id="rev-title" className="mb-8 text-4xl font-bold text-roast">Guests say</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {quotes.map((q) => (
          <figure key={q.who} className="rounded-3xl border-2 border-roast/20 p-6">
            <blockquote className="text-lg">“{q.text}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-roast">{q.who}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
