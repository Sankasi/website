import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    'install',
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
      ],
    },
    'troubleshooting',
    'contributing',
    'trademark',
    'faq',
  ],
};

export default sidebars;
