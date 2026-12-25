import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    'install',
    'getting-started',
    {
      type: 'category',
      label: 'Apps',
      collapsed: false,
      items: [
        'apps-files',
        'apps-settings',
        'apps-store',
        'apps-terminal',
        'apps-text-editor',
        'apps-calendar',
        'apps-camera',
        'apps-clock',
        'apps-image-viewer',
        'apps-photos',
        'apps-music',
        'apps-maps',
        'apps-weather',
        'apps-logs',
        'apps-system-monitor',
      ],
    },
    'troubleshooting',
    'contributing',
    'licences',
    'trademark',
    'faq',
  ],
};

export default sidebars;