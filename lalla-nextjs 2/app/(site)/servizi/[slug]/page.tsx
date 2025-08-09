import { Header } from "../../../_components/Header";
import { Footer } from "../../../_components/Footer";

export default function ServizioPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  return (
    <>
      <Header />
      <main className="py-16 md:py-24">
        <div className="container">
          <h1 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-ink capitalize mb-4">{slug.replaceAll("-", " ")}</h1>
          <p className="text-ink/80">Dettaglio del servizio “{slug}”. Contenuti e gallery verranno collegati al CMS.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
