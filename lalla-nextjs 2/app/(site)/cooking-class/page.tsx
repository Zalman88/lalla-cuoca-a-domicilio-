import { Header } from "../../_components/Header";
import { Footer } from "../../_components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main className="py-16 md:py-24">
        <div className="container">
          <h1 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-ink mb-6">Cooking class</h1>
          <p className="text-ink/80">Contenuto in arrivo. Questa pagina sarà collegata al CMS in uno step successivo.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
