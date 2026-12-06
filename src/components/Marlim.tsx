import { MarlimNetwork } from './MarlimNetwork';

export function Marlim() {
  return (
    <section id="marlim" className="sec sec--round marlim">
      <div className="marlim__inner">
        <div className="marlim__copy">
          <span className="eyebrow eyebrow--dark">Quem é a Marlim</span>
          <h2 className="marlim__title">
            A teia por trás
            <br />
            de cada pagamento
          </h2>
          <p className="marlim__text">
            Pagamentos, risco e dados conectados em uma só plataforma. A Marlim orquestra, e cada transação encontra o caminho que aprova.
          </p>
          <span className="pill-cta">Orquestração inclusa · R$ 0</span>
        </div>

        <div className="marlim__visual">
          <MarlimNetwork />
        </div>
      </div>
    </section>
  );
}
