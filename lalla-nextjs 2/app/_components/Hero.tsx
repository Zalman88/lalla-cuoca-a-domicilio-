export function Hero() {
  return (
    <section className="relative min-h-[85vh] grid place-items-center text-white">
      <img src="/media/hero/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      <div className="relative container text-center max-w-[700px]">
        <h1 className="m-0">
          <span className="block font-[var(--font-playfair)] font-bold text-[clamp(2.5rem,6vw,4.5rem)]">Lalla</span>
          <span className="mt-3 block uppercase tracking-[.08em]">Cuoca e sommelier a domicilio</span>
        </h1>
        <p className="mt-7 mx-auto max-w-prose text-white/90">L&apos;arte del gusto a Casa Tua: trasforma i tuoi desideri in esperienze culinarie coinvolgenti grazie ad un armonioso mix di professionalità e creatività.</p>
        <a href="/contatti#preventivo" className="btn btn-brand mt-8">Prenota la tua cena</a>
      </div>
    </section>
  );
}
