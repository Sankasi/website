import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Gallery from '@site/src/components/Gallery';
import {galleryOrder, groups, screens} from '@site/src/data/screens';

import styles from './screenshots.module.css';

export default function Screenshots(): ReactNode {
  return (
    <Layout title="Screenshots" description="Screenshots of Sankasi OS, a desktop operating system in early development.">
      <main>
        <header className={styles.header}>
          <div className="sk-container">
            <Heading as="h1" className="sk-h1">
              See Sankasi OS.
            </Heading>
            <p className="sk-lead">
              Screenshots from a system in early development. Select any image to view it larger.
            </p>
          </div>
        </header>
        <div className="sk-container">
          {groups.map((g) => (
            <section key={g} className={styles.group} aria-labelledby={`g-${g}`}>
              <Heading as="h2" id={`g-${g}`} className="sk-h3">
                {g}
              </Heading>
              <Gallery ids={galleryOrder.filter((id) => screens[id].group === g)} lightboxIds={galleryOrder} wide={['store']} />
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
