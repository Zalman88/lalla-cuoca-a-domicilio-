type Pillar = { title: string; text: string };
const items: Pillar[] = [
  { title: "Selezione accurata", text: "Materie prime pregiate e menu calibrati sulle esigenze di ogni commensale." },
  { title: "Personalizzazione", text: "Servizi su misura con menù dedicati e dialogo diretto con i clienti." },
  { title: "Comfort e condivisione", text: "Esperienza culinaria a casa o in location privata per momenti indimenticabili." },
];
export function Pillars() {
  return (
    <section id="chi-sono" className="py-16 md:py-24 bg-cream">
      <div className="container">
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((p, i) => (
            <div key={i} className="card text-center">
              <div className="mx-auto mb-4 h-12 w-12 rounded-full grid place-items-center text-brand">
                <div className="h-2 w-2 bg-brand rounded-full" />
              </div>
              <h3 className="font-[var(--font-playfair)] text-2xl text-ink mb-2">{p.title}</h3>
              <p className="text-[15px] text-ink/80 leading-7">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
