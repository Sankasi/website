import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import FeatureRow from '@site/src/components/FeatureRow';
import Gallery from '@site/src/components/Gallery';

import styles from './features.module.css';

const toc = [
  ['desktop', 'Desktop'],
  ['appearance', 'Appearance'],
  ['settings', 'Everyday settings'],
  ['apps', 'Apps'],
  ['getting-started', 'Getting started'],
];

export default function Features(): ReactNode {
  return (
    <Layout
      title="Features"
      description="A closer look at the Sankasi OS desktop, core apps and setup experience as they take shape.">
      <main>
        <header className={styles.header}>
          <div className="sk-container">
            <Heading as="h1" className="sk-h1">
              A closer look at Sankasi.
            </Heading>
            <p className="sk-lead">Explore the desktop, core apps and setup experience as they take shape.</p>
            <nav className={styles.toc} aria-label="On this page">
              {toc.map(([id, label]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <div className="sk-container">
          <div className={styles.sections}>
            <section className={styles.block}>
              <FeatureRow
                id="desktop"
                eyebrow="Desktop"
                title="Launcher, calendar and notifications."
                shot="launcher">
                <p>
                  The top bar stays out of the way. Open the launcher to search for an app or pick one from the grid, and
                  find your recent apps underneath.
                </p>
              </FeatureRow>
              <div className={styles.pair}>
                <FigureCopy
                  title="Calendar"
                  text="Click the clock for a month view with week numbers and upcoming events.">
                  <Gallery ids={['calendar']} lightboxIds={['calendar', 'notifications']} />
                </FigureCopy>
                <FigureCopy
                  title="Notification centre"
                  text="Notifications are grouped by app, with Do Not Disturb at the top.">
                  <Gallery ids={['notifications']} lightboxIds={['calendar', 'notifications']} />
                </FigureCopy>
              </div>
            </section>

            <section className={styles.block}>
              <FeatureRow
                id="appearance"
                reverse
                eyebrow="Appearance"
                title="Light, dark and your colour."
                shot="settings-appearance"
                detail="settings-wallpaper">
                <p>Switch between dark, light and automatic modes, pick an accent colour and set the text size.</p>
                <p>Choose a wallpaper from the built-in collection or add your own photos.</p>
              </FeatureRow>
            </section>

            <section id="settings" className={styles.block}>
              <div className="sk-section-head">
                <p className="sk-eyebrow">Everyday settings</p>
                <Heading as="h2" className="sk-h2">
                  Display, power and sound.
                </Heading>
                <p className="sk-body">
                  Settings keeps each topic on its own page, with plain names and a short description at the top.
                </p>
              </div>
              <Gallery ids={['settings-display', 'settings-power', 'settings-sound']} />
            </section>

            <section className={styles.block}>
              <FeatureRow id="apps" eyebrow="Apps" title="Browse apps in the App Store." shot="store">
                <p>Find apps by category or search for them, and install them from the App Store.</p>
              </FeatureRow>
            </section>

            <section id="getting-started" className={styles.block}>
              <div className="sk-section-head">
                <p className="sk-eyebrow">Getting started</p>
                <Heading as="h2" className="sk-h2">
                  Login and installation.
                </Heading>
                <p className="sk-body">
                  The installer walks through each step: welcome, installation choices, sharing a disk with another system,
                  and creating your account. Public builds are not available yet.
                </p>
              </div>
              <Gallery
                ids={['greeter', 'installer-welcome', 'installer-type', 'installer-alongside', 'installer-account']}
              />
            </section>
          </div>
        </div>

        <section className="sk-section">
          <div className="sk-container">
            <div className={styles.cta}>
              <Heading as="h2" className="sk-h2">
                Public builds are coming.
              </Heading>
              <p className="sk-body">
                There is no download yet. Sankasi OS is in early development, and the first public builds are being
                prepared. Testing so far has been on generic Intel laptops.
              </p>
              <Link className="button button--primary button--lg" to="/docs/install">
                Read installation information
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

function FigureCopy({title, text, children}: {title: string; text: string; children: ReactNode}): ReactNode {
  return (
    <div>
      {children}
      <Heading as="h3" className={`sk-h3 ${styles.figTitle}`}>
        {title}
      </Heading>
      <p className="sk-body">{text}</p>
    </div>
  );
}
