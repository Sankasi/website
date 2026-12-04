import {useState, type ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Screenshot from '@site/src/components/Screenshot';
import Lightbox from '@site/src/components/Lightbox';
import styles from './styles.module.css';

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  /** Main screenshot. */
  shot: string;
  shotCaption?: ReactNode;
  /** Optional smaller second screenshot shown below the main one. */
  detail?: string;
  detailCaption?: ReactNode;
  /** Narrow detail (portrait crops). */
  detailNarrow?: boolean;
  /** Show the detail screenshot on narrow screens only. */
  detailMobileOnly?: boolean;
  /** Put the image on the right. */
  reverse?: boolean;
};

export default function FeatureRow({
  id,
  eyebrow,
  title,
  children,
  shot,
  shotCaption,
  detail,
  detailCaption,
  detailNarrow,
  detailMobileOnly,
  reverse,
}: Props): ReactNode {
  const [open, setOpen] = useState<number | null>(null);
  const ids = detail ? [shot, detail] : [shot];
  return (
    <section id={id} className={clsx(styles.row, reverse && styles.reverse)}>
      <div className={styles.media}>
        <Screenshot
          id={shot}
          caption={shotCaption}
          sizes="(max-width: 996px) 100vw, 680px"
          onOpen={() => setOpen(0)}
        />
        {detail && (
          <Screenshot
            id={detail}
            caption={detailCaption}
            className={clsx(styles.detail, detailNarrow && styles.detailNarrow, detailMobileOnly && styles.mobileOnly)}
            sizes="(max-width: 996px) 70vw, 440px"
            onOpen={() => setOpen(1)}
          />
        )}
      </div>
      <div className={styles.copy}>
        {eyebrow && <p className="sk-eyebrow">{eyebrow}</p>}
        <Heading as="h2" className="sk-h2">
          {title}
        </Heading>
        <div className="sk-body">{children}</div>
      </div>
      <Lightbox ids={ids} index={open} onChange={setOpen} />
    </section>
  );
}
