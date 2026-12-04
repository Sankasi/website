import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Sankasi OS',
  tagline: 'A calm, simple desktop operating system. Open source.',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://sankasi.pages.dev',
  baseUrl: '/',

  organizationName: 'Sankasi',
  projectName: 'website',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/Sankasi/website/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/sankasi-social.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Sankasi OS',
      logo: {
        alt: 'Sankasi OS logo',
        src: 'img/logo.png',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/download', label: 'Download', position: 'left'},
        {
          href: 'https://github.com/Sankasi',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Introduction', to: '/docs/intro'},
            {label: 'Install', to: '/docs/install'},
            {label: 'FAQ', to: '/docs/faq'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'Contributing', to: '/docs/contributing'},
            {label: 'Trademark policy', to: '/docs/trademark'},
            {label: 'GitHub', href: 'https://github.com/Sankasi'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} The Sankasi OS project. Code licensed under Apache-2.0. “Sankasi” and the Sankasi logo are trademarks.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
