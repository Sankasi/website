import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Sankasi OS',
  tagline: 'A calm, simple desktop operating system.',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://sankasi.com',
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
        blog: {
          blogTitle: 'Sankasi OS blog',
          blogDescription: 'News and guides about Sankasi OS, an early alpha Linux-based desktop written mostly in Rust.',
          showReadingTime: true,
          blogSidebarTitle: 'All posts',
          blogSidebarCount: 'ALL',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  headTags: [{tagName: 'link', attributes: {rel: 'me', href: 'https://mastodon.social/@sankasi'}}],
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
        {to: '/features', label: 'Features', position: 'left'},
        {to: '/screenshots', label: 'Screenshots', position: 'left'},
        {to: '/releases', label: 'Releases', position: 'left'},
        {to: '/platform', label: 'Platform', position: 'left'},
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/company', label: 'Contact', position: 'left'},
        {to: '/download', label: 'Download', position: 'right'},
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
          title: 'Explore',
          items: [
            {label: 'Features', to: '/features'},
            {label: 'Screenshots', to: '/screenshots'},
            {label: 'Blog', to: '/blog'},
            {label: 'Docs', to: '/docs/intro'},
            {label: 'FAQ', to: '/docs/faq'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'Company and contact', to: '/company'},
            {label: 'Download', to: '/download'},
            {label: 'How to help', to: '/docs/contributing'},
            {label: 'Licences', to: '/docs/licences'},
            {label: 'Trademark policy', to: '/docs/trademark'},
            {label: 'GitHub', href: 'https://github.com/Sankasi'},
          ],
        },
        {
          title: 'Community',
          items: [
            {label: 'Discord', href: 'https://discord.gg/kv3cA8s4N'},
            {label: 'X', href: 'https://x.com/sankasihq'},
            {label: 'Bluesky', href: 'https://bsky.app/profile/sankasi.com'},
            {label: 'Mastodon', href: 'https://mastodon.social/@sankasi'},
            {label: 'YouTube', href: 'https://www.youtube.com/@sankasihq'},
            {label: 'Reddit', href: 'https://www.reddit.com/user/sankasihq/'},
            {label: 'Email', href: 'mailto:hello@sankasi.com'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Qiaben Healthcare Solutions Pvt. Ltd.<br />1/39, Veerappanur, Coimbatore, Tamil Nadu 641105, India<br />Sankasi and the Sankasi logo are trademarks of Qiaben Healthcare Solutions Pvt. Ltd.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
