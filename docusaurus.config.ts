import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Sankasi OS',
  tagline: 'Brilliantly simple.',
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
        },
        blog: {
          blogTitle: 'Sankasi OS blog',
          blogDescription: 'News and guides about Sankasi OS, a beautifully simple operating system for your PC.',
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

  headTags: [
    {tagName: 'link', attributes: {rel: 'me', href: 'https://mastodon.social/@sankasi'}},
    // Structured data: tells search engines the site's name and which profiles are ours.
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': 'https://sankasi.com/#website',
            url: 'https://sankasi.com/',
            name: 'Sankasi OS',
            alternateName: 'Sankasi',
            publisher: {'@id': 'https://sankasi.com/#brand'},
          },
          {
            '@type': 'Organization',
            '@id': 'https://sankasi.com/#brand',
            name: 'Sankasi OS',
            url: 'https://sankasi.com/',
            logo: 'https://sankasi.com/img/logo-256.png',
            sameAs: [
              'https://github.com/Sankasi',
              'https://x.com/sankasihq',
              'https://bsky.app/profile/sankasi.com',
              'https://mastodon.social/@sankasi',
              'https://www.youtube.com/@sankasihq',
              'https://www.reddit.com/user/sankasihq/',
            ],
          },
        ],
      }),
    },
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
        {to: '/#apps', label: 'Apps', position: 'left', activeBaseRegex: '^$'},
        {to: '/#office', label: 'Office', position: 'left', activeBaseRegex: '^$'},
        {to: '/platform', label: 'Business', position: 'left'},
        {to: '/releases', label: 'Releases', position: 'left'},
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
            {label: 'Apps', to: '/#apps'},
            {label: 'Business', to: '/platform'},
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
