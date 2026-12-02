'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import type { Speaker, Talk } from '@/data/site';

function Who({ speaker }: { speaker: Speaker }) {
  switch (speaker.kind) {
    case 'announced':
      return (
        <p className="talk__who">
          <span className="talk__name">{speaker.name}</span>
          {speaker.role && <span className="talk__role">{speaker.role}</span>}
        </p>
      );
    case 'tba':
      return <p className="talk__who talk__who--tba">{speaker.note}</p>;
  }
}

const initials = (name: string) =>
  name
    .split(' ')
    .filter((_, i, words) => i === 0 || i === words.length - 1)
    .map((word) => word.charAt(0))
    .join('');

// A panel with no photo: a green screen with the initials once the name is out, half on with
// "a confirmar" before that.
function Off({ label, lit }: { label: string; lit: boolean }) {
  return (
    <div className={`talk__face talk__face--off${lit ? ' talk__face--lit' : ''}`}>
      <span className="talk__off led">{label}</span>
    </div>
  );
}

function Face({ speaker, tile = false }: { speaker: Speaker; tile?: boolean }) {
  switch (speaker.kind) {
    case 'announced':
      return speaker.photo ? (
        <div className="talk__face">
          <Image src={speaker.photo} alt="" fill sizes={tile ? "(max-width: 767px) 55vw, (max-width: 1023px) 28vw, 19vw" : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"} />
        </div>
      ) : (
        <Off label={initials(speaker.name)} lit />
      );
    case 'tba':
      return <Off label="A confirmar" lit={false} />;
  }
}

export function TalkCard({ talk, carousel = false, stamp }: {
  talk: Talk;
  carousel?: boolean;
  stamp?: string;
}) {
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();
  const [lead, ...guests] = talk.speakers;
  const stacked = carousel && guests.length > 0;
  const names = talk.speakers.map((speaker) => speaker.kind === 'announced' ? speaker.name : speaker.note);

  const current = talk.speakers[selected];

  return (
    <li className="talk" data-fire>
      <div className="talk__photo">
        {stacked ? (
          <div className="talk__deck" role="group" aria-label={`Participantes de ${talk.title}`}>
            {talk.speakers.map((speaker, index) => (
              <motion.div
                key={names[index]}
                className="talk__card"
                data-selected={index === selected}
                initial={false}
                animate={{
                  rotate: index === selected ? 0 : 3 * Math.sign(index - selected),
                  scale: index === selected ? 1 : 0.91,
                  y: index === selected ? 0 : 8,
                }}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 330, damping: 33 }}
                style={{
                  left: `${3 + 21 * index / guests.length}%`,
                  zIndex: names.length - Math.abs(index - selected),
                }}
              >
                <Face speaker={speaker} />
                <button
                  type="button"
                  className="talk__select"
                  aria-label={names[index]}
                  aria-pressed={index === selected}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setSelected(index);
                  }}
                  tabIndex={-1}
                  onClick={() => setSelected(index)}
                />
              </motion.div>
            ))}
          </div>
        ) : guests.length > 0 ? (
          <div className="talk__mosaic" data-pair={guests.length === 1} role="group" aria-label={`Participantes de ${talk.title}`}>
            {talk.speakers.map((speaker, index) => (
              <div className="talk__tile" key={names[index]}>
                <Face speaker={speaker} tile />
                <button
                  type="button"
                  className="talk__select"
                  aria-pressed={index === selected}
                  onClick={() => setSelected(index)}
                >
                  <span className="talk__caption">{names[index]}</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <Face speaker={lead} />
        )}
        {stamp && <span className="talk__stamp led">{stamp}</span>}
      </div>
      <span className="talk__format">{talk.format}</span>
      <h3 className="talk__title">{talk.title}</h3>
      {stacked && (
        <div className="talk__picker" role="group" aria-label="Escolher participante">
          {names.map((name, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setSelected(index);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <div aria-live={guests.length ? 'polite' : undefined} aria-atomic="true">
        {stacked && current.kind === 'announced' ? (
          <p className="talk__who talk__role">{current.role}</p>
        ) : (
          <Who speaker={current} />
        )}
      </div>
    </li>
  );
}
