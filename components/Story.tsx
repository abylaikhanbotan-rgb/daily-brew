export default function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="mx-auto max-w-6xl px-4">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <h2 id="story-title" className="text-4xl font-bold text-roast">Our story</h2>
        <div className="space-y-4 font-body text-lg" style={{ maxWidth: "65ch" }}>
          <p>Daily Brew started in 2019 as a single espresso machine in a bookshop corner. People came for the coffee and stayed for the conversation.</p>
          <p>Today we roast with two local partners, bake before sunrise, and keep the same rule: every cup is made by someone who knows your name.</p>
        </div>
      </div>
    </section>
  );
}
