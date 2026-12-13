export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-espresso text-oat">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 lg:py-24">
        <div>
          <h1 id="hero-title" className="text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">Slow mornings, <i className="font-normal">fast friends.</i></h1>
          <p className="mt-6 max-w-md text-lg text-oat/85">Small-batch coffee and same-day baking on Abay Street. Open daily from 7:00 to 20:00.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#menu" className="btn-primary">See the menu</a>
            <a href="#reserve" className="btn-ghost">Reserve a table</a>
          </div>
        </div>
        <div className="flex justify-center" aria-hidden="true">
          <div className="flex h-64 w-64 items-center justify-center rounded-full bg-saffron sm:h-80 sm:w-80">
            <div className="h-40 w-40 rounded-full bg-roast ring-8 ring-oat sm:h-52 sm:w-52" />
          </div>
        </div>
      </div>
    </section>
  );
}
