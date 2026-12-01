import { competitions } from '@/data/site';

// A pictogram on the LED grid, drawn like the mark: square cells at rest, round when the row is hovered.
function Glyph({ rows }: { rows: string[] }) {
  const cells = rows.flatMap((row, y) => [...row].flatMap((c, x) => (c === '#' ? [{ x, y }] : [])));
  return (
    <svg className="hero-comp__glyph" viewBox={`0 0 ${rows[0].length * 10} ${rows.length * 10}`} aria-hidden="true">
      {cells.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x * 10 + 1} y={y * 10 + 1} width="8" height="8" />
      ))}
    </svg>
  );
}

// In the hero, beside the title: the two contests with sign-up open, in the same rows as the days below.
// Each row says what the contest is and opens its sign-up in the app (after the SUAP login).
export function CompetitionsBanner() {
  return (
    <aside className="hero-comp" aria-labelledby="hero-comp-title">
      <p className="hero-comp__head">
        <span className="hero-comp__title led" id="hero-comp-title">
          Competições
        </span>
        <span className="hero-comp__note">Inscrição aberta no app até quinta</span>
      </p>
      <ul className="hero-comp__list">
        {competitions.map((c) => (
          <li key={c.id}>
            <a
              className="hero-comp__item"
              href={c.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-inscricao={c.id}
              data-local="hero"
            >
              <Glyph rows={c.glyph} />
              <span className="hero-comp__name">{c.title}</span>
              <span className="hero-comp__teaser">{c.teaser}</span>
              <span className="hero-comp__go">
                Inscrever-se <span aria-hidden="true">→</span>
              </span>
              <span className="sr-only"> (no ETAL Connect, abre em nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="hero-comp__rules" href="#ctf">
        Regras e regulamentos
      </a>
    </aside>
  );
}
