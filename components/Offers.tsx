interface Offer { title: string; text: string; tone: string }
const offers: Offer[] = [
  { title: "Early bird", text: "Any coffee + croissant for $5.50 before 9:00.", tone: "bg-saffron text-espresso" },
  { title: "Bring a friend", text: "Second tea is half price on weekdays.", tone: "bg-sage text-oat" },
  { title: "Loyalty card", text: "Every 7th drink is on us.", tone: "bg-fig text-oat" },
];

export default function Offers() {
  return (
    <section id="offers" aria-labelledby="offers-title" className="mx-auto max-w-6xl px-4">
      <h2 id="offers-title" className="mb-8 text-4xl font-bold text-roast">Special offers</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map((o) => (
          <li key={o.title} className={`rounded-3xl p-6 ${o.tone}`}>
            <h3 className="text-2xl font-bold">{o.title}</h3>
            <p className="mt-2">{o.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
