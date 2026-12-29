import {useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {screens, SHOTS_VERSION} from '@site/src/data/screens';
import styles from './styles.module.css';

type Props = {
  ids: string[];
  index: number | null;
  onChange: (index: number | null) => void;
};

export default function Lightbox({ids, index, onChange}: Props): ReactNode {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const base = useBaseUrl('/img/screens/');
  const [level, setLevel] = useState(0);
  const zoom = level > 0;
  const cycle = () => setLevel((l) => (l + 1) % 3);

  useEffect(() => setLevel(0), [index]);

  // Keep the centre of the image in view when zooming in.
  useLayoutEffect(() => {
    const v = viewportRef.current;
    if (!v) return;
    v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2;
    v.scrollTop = (v.scrollHeight - v.clientHeight) / 2;
  }, [level]);

  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (d: number) => {
      if (index === null) return;
      onChange((index + d + ids.length) % ids.length);
    },
    [index, ids.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight' && !zoom) {
        step(1);
      } else if (e.key === 'ArrowLeft' && !zoom) {
        step(-1);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]');
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, zoom, close, step]);

  if (index === null) return null;
  const s = screens[ids[index]];
  const src = `${base}${s.id}.webp?v=${SHOTS_VERSION}`;
  const many = ids.length > 1;

  return (
    <div className={styles.backdrop} onClick={close}>
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={s.title}
        onClick={(e) => e.stopPropagation()}>
        <div className={styles.toolbar}>
          {many && (
            <span className={styles.counter}>
              {index + 1} / {ids.length}
            </span>
          )}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.zoomButton}
              onClick={cycle}
              aria-pressed={zoom}>
              {level === 0 ? 'Zoom' : level === 1 ? 'Zoom more' : 'Fit'}
            </button>
            <a className={styles.link} href={src} target="_blank" rel="noopener">
              Full image
            </a>
          </div>
          <button ref={closeRef} type="button" className={styles.iconButton} onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div ref={viewportRef} className={`${styles.viewport} ${zoom ? styles.zoomed : ''}`}>
          <div className={styles.inner}>
            <img
              className={styles.image}
              src={src}
              width={s.width}
              height={s.height}
              alt={s.alt}
              style={zoom ? {width: `${s.width * level}px`} : undefined}
              onClick={cycle}
            />
          </div>
        </div>

        <div className={styles.footer}>
          {many ? (
            <button type="button" className={styles.nav} onClick={() => step(-1)} aria-label="Previous screenshot">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : (
            <span className={styles.navSpacer} />
          )}
          <div className={styles.captionBox}>
            <p className={styles.caption}>{s.title}</p>
            <p className={styles.hint}>{zoom ? 'Drag or scroll to explore.' : 'Select the image or Zoom to enlarge.'}</p>
          </div>
          {many ? (
            <button type="button" className={styles.nav} onClick={() => step(1)} aria-label="Next screenshot">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : (
            <span className={styles.navSpacer} />
          )}
        </div>
      </div>
    </div>
  );
}
