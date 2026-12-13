const links = [["Story", "#story"], ["Menu", "#menu"], ["Offers", "#offers"], ["Reviews", "#reviews"], ["Visit", "#contacts"]];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-espresso/10 bg-oat/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-3">
        <a href="#top" className="font-display text-2xl font-bold text-espresso">Daily Brew</a>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
            {links.map(([t, h]) => (
              <li key={h}><a href={h} className="rounded px-1 py-1 text-roast hover:text-fig focus-visible:ring-2 focus-visible:ring-saffron">{t}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
