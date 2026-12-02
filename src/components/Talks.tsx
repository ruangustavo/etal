import { dayById, talks } from '@/data/site';
import { TalkCard } from './TalkCard';

export function Talks() {
  return (
    <section className="talks field field--noite" id="palestras" data-tone="noite" aria-labelledby="palestras-title">
      <div className="section-head">
        <h2 className="section-title led" id="palestras-title" data-split="lines">
          Palestras
        </h2>
        <p className="section-note">Palestras, mesas-redondas e rodas de conversa. Os outros temas e nomes saem em breve.</p>
      </div>
      <ol className="talks__list">
        {talks.map((talk) => (
          <TalkCard
            key={talk.slug}
            talk={talk}
            carousel={talk.carousel}
            stamp={talk.schedule && `${dayById(talk.schedule.day).weekday.slice(0, 3)} ${talk.schedule.start}${talk.room ? ` · ${talk.room}` : ''}`}
          />
        ))}
      </ol>
    </section>
  );
}
