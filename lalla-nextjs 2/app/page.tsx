import { Header } from "./_components/Header";
import { Hero } from "./_components/Hero";
import { Pillars } from "./_components/Pillars";
import { TradInnovation } from "./_components/TradInnovation";
import { Footer } from "./_components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pillars />
        <TradInnovation />
      </main>
      <Footer />
    </>
  );
}
