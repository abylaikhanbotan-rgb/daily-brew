import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import MenuSection from "@/components/MenuSection";
import Offers from "@/components/Offers";
import Testimonials from "@/components/Testimonials";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <MenuSection />
        <Offers />
        <Testimonials />
        <Reservation />
        <Footer />
      </main>
    </>
  );
}
