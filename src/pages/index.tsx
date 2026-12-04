import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Screenshot from '@site/src/components/Screenshot';
import FeatureRow from '@site/src/components/FeatureRow';
import Gallery from '@site/src/components/Gallery';
import {galleryOrder} from '@site/src/data/screens';

import styles from './index.module.css';

function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className="sk-container">
        <div className={styles.heroText}>
          <Heading as="h1" className="sk-display">
            A calmer desktop.
          </Heading>
          <p className={styles.heroBody}>
            Sankasi OS is a Linux-based operating system with its own desktop and core apps. Simple by design, with one
            clear way to do each thing.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/features">
              Explore features
            </Link>
            <Link className={`button button--secondary button--lg ${styles.secondary}`} to="/screenshots">
              View screenshots
            </Link>
          </div>
          <p className={styles.heroStatus}>
            <span className="sk-status">In early development. Not ready for daily use.</span>
          </p>
        </div>
        <Screenshot
          id="launcher"
          priority
          caption={false}
          className={styles.heroShot}
          sizes="(max-width: 1168px) 100vw, 1120px"
        />
      </div>
    </header>
  );
}

function Features(): ReactNode {
  return (
    <div className="sk-container">
      <div className={styles.features}>
        <FeatureRow
          eyebrow="Desktop"
          title="A clear place to begin."
          shot="launcher-detail"
          shotCaption="App launcher detail: search, apps and recents.">
          <p>Find apps in the launcher. Keep the desktop quiet and familiar.</p>
        </FeatureRow>
        <FeatureRow
          reverse
          eyebrow="Appearance"
          title="Make it feel like yours."
          shot="settings-appearance"
          detail="settings-wallpaper">
          <p>Choose light or dark appearance, an accent colour and a wallpaper.</p>
        </FeatureRow>
        <FeatureRow
          eyebrow="Notifications"
          title="Keep updates together."
          shot="notifications">
          <p>Review notifications in one place, with Do Not Disturb close at hand.</p>
        </FeatureRow>
        <FeatureRow
          reverse
          eyebrow="Installation"
          title="A beginning, step by step."
          shot="installer-type">
          <p>
            The installer guides setup, from installation choices to creating an account. Sankasi OS already installs
            and runs on real laptops.
          </p>
          <p className="sk-note">Still in early development; not ready for daily use.</p>
        </FeatureRow>
      </div>
    </div>
  );
}

function Apps(): ReactNode {
  return (
    <section className="sk-section">
      <div className="sk-container">
        <div className="sk-section-head">
          <p className="sk-eyebrow">Apps</p>
          <Heading as="h2" className="sk-h2">
            The essentials, taking shape.
          </Heading>
          <p className="sk-body">Explore the App Store and settings for appearance, displays, power and sound.</p>
        </div>
        <Gallery
          ids={['store', 'settings-display', 'settings-power', 'settings-sound']}
          wide={['store']}
          lightboxIds={galleryOrder}
        />
        <p className={styles.more}>
          <Link to="/screenshots">See all screenshots →</Link>
        </p>
      </div>
    </section>
  );
}

function OpenSource(): ReactNode {
  return (
    <section className={`sk-section ${styles.open}`}>
      <div className="sk-container">
        <div className={styles.openInner}>
          <hr className="sk-rule" />
          <Heading as="h2" className="sk-h2">
            Built in the open.
          </Heading>
          <p className="sk-body">
            Sankasi’s compositor, shell and core apps are written mostly in Rust. The code is licensed under Apache-2.0.
            The source code is being prepared for public release.
          </p>
          <p className={styles.fine}>
            The Sankasi name and logo are trademarks. See the <Link to="/docs/trademark">trademark policy</Link> and{' '}
            <Link to="/docs/contributing">how to contribute</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

function BuildStatus(): ReactNode {
  return (
    <section id="build-status" className={`sk-section ${styles.ctaSection}`}>
      <div className="sk-container">
        <div className={styles.cta}>
          <Heading as="h2" className="sk-h2">
            Public builds are coming.
          </Heading>
          <p className="sk-body">
            There is no download yet. Sankasi OS is in early development, and the first public builds are being prepared.
            Testing so far has been on generic Intel laptops.
          </p>
          <Link className="button button--primary button--lg" to="/docs/install">
            Read installation information
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="A calmer desktop"
      description="Sankasi OS is a Linux-based operating system with its own desktop and core apps, written mostly in Rust. In early development.">
      <Hero />
      <main>
        <Features />
        <Apps />
        <OpenSource />
        <BuildStatus />
      </main>
    </Layout>
  );
}
