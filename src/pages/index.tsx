import {useEffect, useRef, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import clsx from 'clsx';

import {groups, Shelf, Thread} from '@site/src/components/Family';
import styles from './index.module.css';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const part = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);

const scenes = [
  {img: 'photos', alt: 'Photos with a library of nature pictures', w: 958, h: 664, title: 'Your pictures. Front row.'},
  {img: 'calendar', alt: 'Calendar showing a month', w: 958, h: 666, title: 'Your week, in one look.'},
  {img: 'files', alt: 'Files with the Documents folder open', w: 958, h: 640, title: 'Everything in its place.'},
];

/** The laptop opens, the reader moves into its screen, and real windows rise one after the other. */
function Stage(): ReactNode {
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    el.dataset.live = '';
    const lap = el.querySelector<HTMLElement>('[data-lap]')!;
    const screen = el.querySelector<HTMLElement>('[data-screen]')!;
    const words = el.querySelector<HTMLElement>('[data-words]')!;
    const wins = [...el.querySelectorAll<HTMLElement>('[data-win]')];
    const caps = [...el.querySelectorAll<HTMLElement>('[data-cap]')];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const run = el.offsetHeight - innerHeight;
      const p = clamp(-el.getBoundingClientRect().top / run);
      const sw = screen.offsetWidth;
      const sh = screen.offsetHeight;
      const wide = innerWidth > innerHeight;
      const full = wide ? Math.max(innerWidth / sw, innerHeight / sh) : (innerWidth / sw) * 1.5;
      const z = ease(part(p, 0.03, 0.3));
      const top = lap.offsetTop + screen.offsetTop + sh / 2;
      const aim = wide ? innerHeight / 2 : innerHeight * 0.42;
      lap.style.transform = `translate(-50%, ${(aim - top) * z}px) scale(${1 + (full - 1) * z})`;
      lap.style.transformOrigin = `50% ${screen.offsetTop + sh / 2}px`;
      words.style.opacity = String(1 - part(p, 0.01, 0.12));
      words.style.transform = `translateY(${part(p, 0, 0.14) * 60}px)`;
      words.style.visibility = p > 0.14 ? 'hidden' : 'visible';
      wins.forEach((w, i) => {
        const a = 0.32 + i * 0.2;
        const up = ease(part(p, a, a + 0.1));
        const back = i < wins.length - 1 ? ease(part(p, a + 0.2, a + 0.3)) : 0;
        w.style.opacity = String(Math.min(1, up * 1.6) * (1 - back * 0.55));
        w.style.transform = `translate(-50%, ${(1 - up) * 62 - back * 5}%) scale(${0.92 + up * 0.08 - back * 0.08})`;
        const c = caps[i];
        c.style.opacity = String(part(p, a + 0.05, a + 0.1) * (1 - (i < wins.length - 1 ? part(p, a + 0.16, a + 0.2) : 0)));
      });
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    addEventListener('scroll', ask, {passive: true});
    addEventListener('resize', ask);
    return () => {
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={box} className={styles.stage}>
      <div className={styles.pin}>
        <div className={styles.lap} data-lap>
          <div className={styles.lid}>
            <div className={styles.screen} data-screen>
              <img src="/img/home/desktop.webp" alt="The Sankasi desktop" width={1920} height={1080} fetchPriority="high" />
              {scenes.map((s) => (
                <img key={s.img} className={styles.win} data-win src={`/img/home/${s.img}.webp`} alt={s.alt} width={s.w} height={s.h} />
              ))}
            </div>
          </div>
          <div className={styles.base} />
          <div className={styles.glow} />
        </div>
        <div className={styles.words} data-words>
          <Heading as="h1">Brilliantly simple.</Heading>
          <p>A new operating system for your PC, with a desktop and apps that feel like one.</p>
          <div className={styles.go}>
            <Link className={styles.blue} to="/download">
              Get the alpha
            </Link>
            <Link className={styles.more} to="#apps">
              See the apps
            </Link>
          </div>
        </div>
        {scenes.map((s) => (
          <p key={s.img} className={styles.cap} data-cap>
            {s.title}
          </p>
        ))}
      </div>
    </header>
  );
}

const promises = [
  ['No account needed.', 'Make a name and a password on your own PC, and start.'],
  ['Works without the internet.', 'Your desktop, your files and your apps are on your computer.'],
  ['Updates when you say so.', 'See what changes, then choose the moment.'],
];

export default function Home(): ReactNode {
  const links = useBrokenLinks();
  ['apps', ...groups.map((g) => g.id)].forEach((id) => links.collectAnchor(id));
  return (
    <Layout
      title="Brilliantly simple operating system for your PC"
      description="Sankasi OS is a brilliantly simple operating system for your PC, with its own desktop and a whole family of apps: every day, office, photo, film and sound, 3D and business.">
      <main className={clsx('sk-home', styles.home)}>
        <Stage />

        <section id="apps" className={styles.sec}>
          <Heading as="h2">
            One desktop.
            <br />A whole family.
          </Heading>
          <p className={styles.sub}>Write, count, draw, cut, compose, build. And run your business with it.</p>
          <Shelf />
        </section>

        <section className={clsx(styles.sec, styles.biz)}>
          <Heading as="h2">
            Your whole business.
            <br />
            One clear view.
          </Heading>
          <p className={styles.sub}>Type it once. Everybody who needs it, has it.</p>
          <Thread />
          <Link className={styles.more} to="/platform">
            Sankasi for business
          </Link>
        </section>

        <section className={clsx(styles.sec, styles.own)}>
          <Heading as="h2">Your computer stays yours.</Heading>
          <div className={styles.three}>
            {promises.map(([a, b]) => (
              <div key={a}>
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="build-status" className={clsx(styles.sec, styles.end)}>
          <Heading as="h2">Be one of the first.</Heading>
          <p className={styles.sub}>
            Sankasi OS 0.1.0 Alpha 17 is an early alpha, not for daily use: try it in a virtual machine or on a spare
            machine.
          </p>
          <div className={styles.go}>
            <Link className={styles.blue} to="/download">
              Get the alpha
            </Link>
            <Link className={styles.more} to="/releases">
              What is new
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
