import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  accent: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Calm by design',
    accent: 'var(--sk-cyan)',
    description: (
      <>
        A quiet, familiar desktop with one clear way to do each thing and
        nothing in your way.
      </>
    ),
  },
  {
    title: 'Its own desktop',
    accent: 'var(--sk-blue)',
    description: (
      <>
        A Linux-based system with its own compositor, shell and core apps,
        written mostly in Rust, with frosted-glass windows.
      </>
    ),
  },
  {
    title: 'Open source',
    accent: 'var(--sk-green)',
    description: (
      <>
        The code is licensed under Apache-2.0. The source and first public
        builds are being prepared.
      </>
    ),
  },
];

function Feature({title, accent, description}: FeatureItem) {
  return (
    <div className="col col--4">
      <div className={styles.card} style={{borderTopColor: accent}}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
