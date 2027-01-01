import type {ReactNode} from 'react';

import styles from './styles.module.css';

type App = [icon: string, name: string, does: string];
type Group = {id: string; name: string; line: string; now?: boolean; apps: App[]};

/** Every app of the family, in groups. `now` = part of the alpha today. */
export const groups: Group[] = [
  {
    id: 'every',
    name: 'Every day',
    line: 'The things you open first.',
    now: true,
    apps: [
      ['files', 'Files', 'Find it, move it, share it'],
      ['photos', 'Photos', 'Every picture, one library'],
      ['music', 'Music', 'Press play'],
      ['calendar', 'Calendar', 'Your days in order'],
      ['notes', 'Notes', 'Before you forget'],
      ['maps', 'Maps', 'Also offline'],
      ['camera', 'Camera', 'Smile'],
      ['terminal', 'Terminal', 'For the keys'],
    ],
  },
  {
    id: 'office',
    name: 'Office',
    line: 'Work that looks like you meant it.',
    apps: [
      ['writer', 'Writer', 'Letters and long documents'],
      ['spreadsheet', 'Spreadsheet', 'Numbers, tables, charts'],
      ['slides', 'Slides', 'Talks people remember'],
      ['pdf', 'PDF', 'Read, mark, sign'],
      ['mail', 'Mail', 'All your post in one place'],
    ],
  },
  {
    id: 'photo',
    name: 'Photo and design',
    line: 'From the first line to the finished picture.',
    apps: [
      ['photo-editor', 'Photo Editor', 'One picture, every detail'],
      ['photo-lab', 'Photo Lab', 'A whole shoot, developed'],
      ['draw', 'Draw', 'Clean lines at any size'],
      ['fonts', 'Fonts', 'Your own letters'],
      ['prototype', 'Prototype', 'Try it before you build it'],
    ],
  },
  {
    id: 'film',
    name: 'Film and sound',
    line: 'Cut it. Colour it. Turn it up.',
    apps: [
      ['movie', 'Movie', 'Cut your film'],
      ['motion-fx', 'Motion FX', 'Titles and effects'],
      ['animate', 'Animate', 'Drawings that move'],
      ['audio', 'Audio', 'Record and mix'],
      ['beat-maker', 'Beat Maker', 'Make the beat'],
    ],
  },
  {
    id: 'three',
    name: '3D and making',
    line: 'Build it on the screen first.',
    apps: [
      ['cad', 'CAD', 'Parts with exact sizes'],
      ['texture', 'Texture', 'Surfaces that feel real'],
      ['materials', 'Materials', 'How things catch the light'],
    ],
  },
  {
    id: 'business',
    name: 'Business',
    line: 'Every part of your company, together.',
    apps: [
      ['contacts', 'Customers', 'Who called, what comes next'],
      ['writer', 'Offers and invoices', 'From the offer to the payment'],
      ['spreadsheet', 'Accounts', 'Know where you stand'],
      ['files', 'Stock and purchasing', 'What is there, what is coming'],
      ['calendar', 'Team', 'Staff, leave and payroll'],
    ],
  },
];

export function Shelf(): ReactNode {
  return (
    <div className={styles.shelf}>
      {groups.map((g) => (
        <article key={g.id} id={g.id} className={`${styles.card} ${styles[g.id]}`}>
          <header>
            <span>{g.now ? 'In the alpha' : 'In the works'}</span>
            <h3>{g.name}</h3>
            <p>{g.line}</p>
          </header>
          <ul>
            {g.apps.map(([icon, name, does]) => (
              <li key={name}>
                <img src={`/img/apps/${icon}.webp`} alt="" width={192} height={192} loading="lazy" />
                <b>{name}</b>
                <small>{does}</small>
              </li>
            ))}
          </ul>
        </article>
      ))}
      <p className={styles.note}>The apps in the works arrive one by one during 2027. Plans can change.</p>
    </div>
  );
}

const stops: [number, number, number, string][] = [
  [40, 150, 44, 'Customer'],
  [300, 130, -26, 'Offer'],
  [540, 130, 44, 'Invoice'],
  [780, 120, -26, 'Payment'],
  [1020, 130, 44, 'Stock'],
  [1160, 120, -26, 'Team'],
];
const line =
  'M40 150 C140 40 240 40 300 130 S460 230 540 130 700 30 780 120 940 230 1020 130 1120 90 1160 120';

export function Thread(): ReactNode {
  return (
    <svg className={styles.thread} viewBox="0 0 1200 260" role="img" aria-label="Customer, offer, invoice, payment, stock and team on one line">
      <path d={line} />
      <path className={styles.light} d={line} />
      {stops.map(([x, y, dy, t]) => (
        <g key={t} transform={`translate(${x} ${y})`}>
          <circle r="9" />
          <text y={dy}>{t}</text>
        </g>
      ))}
    </svg>
  );
}
