import { Board } from './Board';

export function Schedule() {
  return (
    <section className="schedule field field--noite" id="programacao" data-tone="noite" data-edge aria-labelledby="programacao-title">
      <div className="section-head">
        <h2 className="section-title led" id="programacao-title" data-split="lines">
          Programação
        </h2>
        <p className="section-note">Na quinta-feira, 3 de dezembro, “NADIC 5 Anos: História, impacto e futuro” acontece em novo horário, das 15h30 às 16h30. Logo depois, às 16h30, começa a mesa-redonda “Do Planejamento à Entrega”.</p>
      </div>
      <Board />
    </section>
  );
}
