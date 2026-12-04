import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className="container">
        <img
          className={styles.heroLogo}
          src={useBaseUrl('/img/logo-256.png')}
          alt="Sankasi OS logo"
          width={128}
          height={128}
        />
        <Heading as="h1" className={styles.heroTitle}>
          Sankasi OS
        </Heading>
        <p className={styles.heroTagline}>
          A calm, simple desktop operating system. Open source.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/docs/intro">
            Learn more
          </Link>
          <Link className="button button--secondary button--lg" to="/download">
            Download
          </Link>
        </div>
      </div>
    </header>
  );
}

function ComingSoon(): ReactNode {
  return (
    <section className={styles.soon}>
      <div className="container">
        <div className={styles.soonCard}>
          <Heading as="h2">Builds coming soon</Heading>
          <p>
            Sankasi OS is in early development. It installs and runs on real
            laptops, but it is not ready for daily use yet. The source code and
            the first public builds are being prepared.
          </p>
          <Link to="/download">What to expect</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="A calm, simple desktop operating system"
      description="Sankasi OS is a Linux-based desktop with its own compositor, shell and core apps, written mostly in Rust.">
      <Hero />
      <main>
        <HomepageFeatures />
        <ComingSoon />
      </main>
    </Layout>
  );
}
