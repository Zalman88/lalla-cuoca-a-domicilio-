export function Header() {
  return (
    <header className="header-blur">
      <div className="container flex items-center justify-between py-4">
        <a href="/" className="flex items-center gap-3" aria-label="Torna alla home">
          <img src="/logo.svg" alt="Logo Lalla" className="h-10 w-auto" />
        </a>
        <nav className="hidden md:block" aria-label="Menu principale">
          <ul className="flex gap-8 text-[15px] font-medium text-ink/80">
            <li><a href="/#chi-sono" className="hover:text-ink">Chi sono</a></li>
            <li><a href="/concept" className="hover:text-ink">Il Concept</a></li>
            <li><a href="/servizi" className="hover:text-ink">Le Proposte</a></li>
            <li><a href="/contatti" className="hover:text-ink">Contatti</a></li>
          </ul>
        </nav>
        <a href="/contatti#preventivo" className="btn btn-brand">Richiedi preventivo</a>
      </div>
    </header>
  );
}
