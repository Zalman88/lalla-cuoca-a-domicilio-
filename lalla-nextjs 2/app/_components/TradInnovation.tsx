export function TradInnovation() {
  const images = [
    "/media/piatti/spaghetti-ai-ricci.jpg",
    "/media/piatti/tortino-di-barbabietola.jpg",
    "/media/piatti/risotto-ai-piselli-e-fiori.jpg",
    "/media/piatti/ravioli-ripieni-vegetariani.jpg",
    "/media/piatti/polpettine-di-calamari.jpg",
    "/media/piatti/cheesecake-scomposta.jpg",
  ];
  return (
    <section className="py-16 md:py-24">
      <div className="container text-center">
        <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-ink mb-3">Tradizione e Innovazione</h2>
        <p className="max-w-[700px] mx-auto mb-10 text-ink/80">
          Cucina tipica locale con sguardo attento alle nuove tendenze. Tecniche moderne che rispettano la memoria dei sapori.
        </p>
        <div className="overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="inline-flex gap-5">
            {images.map((src, i) => (
              <div key={i} className="inline-block">
                <img src={src} alt="Piatto" className="h-[220px] w-[330px] md:h-[300px] md:w-[450px] object-cover rounded-xl shadow-soft transition hover:scale-[1.03]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
