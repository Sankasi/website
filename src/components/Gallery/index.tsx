import {useState, type ReactNode} from 'react';
import clsx from 'clsx';
import Screenshot from '@site/src/components/Screenshot';
import Lightbox from '@site/src/components/Lightbox';
import styles from './styles.module.css';

type Props = {
  /** Screens shown in this grid. */
  ids: string[];
  /** Screens the lightbox steps through (defaults to ids). */
  lightboxIds?: string[];
  /** Screens that span the whole row (wide crops). */
  wide?: string[];
  className?: string;
};

export default function Gallery({ids, lightboxIds, wide = [], className}: Props): ReactNode {
  const all = lightboxIds ?? ids;
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className={clsx(styles.grid, className)}>
        {ids.map((id) => (
          <Screenshot
            key={id}
            id={id}
            thumb={!wide.includes(id)}
            sizes="(max-width: 996px) 100vw, 1120px"
            className={clsx(styles.item, wide.includes(id) && styles.wide)}
            onOpen={() => setOpen(all.indexOf(id))}
          />
        ))}
      </div>
      <Lightbox ids={all} index={open} onChange={setOpen} />
    </>
  );
}
