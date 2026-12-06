const NAV = [
  { href: '#marlim', label: 'A Marlim' },
  { href: '#clientes', label: 'Clientes' },
  { href: '#problema', label: 'O problema' },
  { href: '#solucao', label: 'A solução' },
  { href: '#plataforma', label: 'Por que a Marlim' },
  { href: '#proposta', label: 'A proposta' },
  { href: '#proximos', label: 'Próximos passos' },
];

type HeaderProps = { ctaHref: string };

export function Header({ ctaHref }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#topo" className="brand">
          <span className="brand__word">
            marlim<span className="brand__dot">.</span>co
          </span>
          <span className="brand__x" aria-hidden="true">
            ×
          </span>
          <span className="brand__partner">Turbi</span>
        </a>

        <nav className="nav-links" aria-label="Seções da proposta">
          {NAV.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--primary" href={ctaHref} target="_blank" rel="noopener noreferrer" style={{ minHeight: 44, padding: '0 20px', fontSize: 15, whiteSpace: 'nowrap' }}>
          Agendar 30 min
        </a>
      </div>
    </header>
  );
}
