import type {CSSProperties, ReactNode} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {screens, SHOTS_VERSION} from '@site/src/data/screens';
import styles from './styles.module.css';

type Props = {
  id: string;
  /** Load immediately (hero). Everything else is lazy-loaded. */
  priority?: boolean;
  /** Use the small preview file only (grids). */
  thumb?: boolean;
  /** Show the caption under the frame. */
  caption?: ReactNode | false;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  onOpen?: () => void;
};

export default function Screenshot({
  id,
  priority = false,
  thumb = false,
  caption,
  sizes = '(max-width: 996px) 100vw, 1120px',
  className,
  style,
  onOpen,
}: Props): ReactNode {
  const s = screens[id];
  const full = useBaseUrl(`/img/screens/${id}.webp?v=${SHOTS_VERSION}`);
  const small = useBaseUrl(`/img/screens/${id}-thumb.webp?v=${SHOTS_VERSION}`);
  const img = (
    <img
      src={thumb ? small : full}
      srcSet={thumb ? undefined : `${small} ${s.thumbWidth}w, ${full} ${s.width}w`}
      sizes={thumb ? undefined : sizes}
      width={s.width}
      height={s.height}
      alt={s.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  );
  const shown = caption === undefined ? s.title : caption;
  return (
    <figure className={clsx(styles.figure, className)} style={style}>
      {onOpen ? (
        <button
          type="button"
          className={clsx(styles.frame, styles.button, thumb && styles.box)}
          onClick={onOpen}
          aria-label={`Open screenshot: ${s.title}`}>
          {img}
        </button>
      ) : (
        <div className={clsx(styles.frame, thumb && styles.box)}>{img}</div>
      )}
      {shown !== false && (
        <figcaption className={styles.caption}>
          <span>{shown}</span>
          {onOpen && (
            <button type="button" className={styles.enlarge} onClick={onOpen} tabIndex={-1} aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5L9 7M2.5 13.5L7 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Enlarge
            </button>
          )}
        </figcaption>
      )}
    </figure>
  );
}
