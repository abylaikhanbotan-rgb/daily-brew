export default function Footer() {
  return (
    <>
      <section id="contacts" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4">
        <h2 id="contact-title" className="mb-6 text-4xl font-bold text-roast">Visit us</h2>
        <address className="grid gap-4 not-italic sm:grid-cols-3">
          <p><strong className="block">Address</strong>12 Abay Street, Petropavl</p>
          <p><strong className="block">Hours</strong>Daily 7:00–20:00</p>
          <p><strong className="block">Contact</strong><a href="mailto:hello@dailybrew.example">hello@dailybrew.example</a></p>
        </address>
      </section>
      <footer className="mt-8 bg-espresso py-8 text-center text-sm text-oat/80">© 2026 Daily Brew. Demonstration project.</footer>
    </>
  );
}
