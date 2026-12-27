import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: " ",
  tagline: 'The free and open-source video conferencing software for full control and privacy. Host secure, scalable, and customizable AI-powered meetings on your own servers.',
  favicon: 'img/favicon/favicon-32x32.png',
  titleDelimiter: " ",

  // Set the production url of your site here
  url: 'https://www.plugnmeet.org',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'mynaparrot', // Usually your GitHub org/user name.
  projectName: 'plugNmeet-docs', // Usually your repo name.

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
  },

  // Explicit index.ts: Docusaurus resolves local plugin paths with require.resolve,
  // which does not map a directory to a TypeScript entry file.
  plugins: ['./plugins/docs-index-plugin/index.ts'],

  // Scrolls the docs sidebar to the active link on navigation/direct loads.
  clientModules: ['./src/clientModules/sidebarAutoScroll.js'],

  // Offline-capable search (docs + blog, EN + ES). Index is built at build time.
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'es'],
        indexDocs: true,
        indexBlog: true,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/mynaparrot/plugNmeet-docs/edit/main/',
        },
        blog: {
          showReadingTime: true,
          postsPerPage: 20,
          blogSidebarCount: 15,
          // Please change this to your repo.
          editUrl:
            'https://github.com/mynaparrot/plugNmeet-docs/edit/main/',
          feedOptions: {
            type: 'all',
            copyright: `Copyright © ${new Date().getFullYear()} MynaParrot SL.`,
            createFeedItems: async (params) => {
              const {blogPosts, defaultCreateFeedItems, ...rest} = params;
              return defaultCreateFeedItems({
                blogPosts: blogPosts.filter((item, index) => index < 25),
                ...rest,
              });
            },
          }
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    navbar: {
      logo: {
        alt: 'plugNmeet',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'doc',
          docId: 'intro',
          position: 'right',
          label: 'Getting Started',
        },
        {
          type: 'doc',
          docId: 'user-guide/overview',
          position: 'right',
          label: 'User Guide',
        },
        {
          type: 'doc',
          docId: 'ai-agent/overview',
          position: 'right',
          label: 'AI Agent',
        },
        {
          type: 'doc',
          docId: 'api/intro',
          position: 'right',
          label: 'API',
        },
        {
          to: '/blog',
          label: 'Blog',
          position: 'right'
        },
        {
          href: 'https://www.plugnmeet.cloud',
          label: 'Cloud',
          position: 'right',
        },
        {
          href: 'https://demo.plugnmeet.com/landing.html',
          label: 'Demo',
          position: 'right',
        },
        {
          href: 'https://github.com/mynaparrot/plugNmeet',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Quick links',
          items: [
            {
              label: 'Docs',
              to: '/docs/intro',
            },
            {
              label: 'API',
              to: '/docs/api/intro',
            },
            {
              label: 'Cloud',
              href: 'https://www.plugnmeet.cloud',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Forum',
              href: 'https://github.com/mynaparrot/plugNmeet/discussions',
            },
            {
              label: 'Discord chat',
              href: 'https://discord.gg/2X2ZaCHu4C',
            }
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/mynaparrot/plugNmeet',
            },
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'Demo',
              href: 'https://demo.plugnmeet.com/landing.html',
            },
          ]
        }
      ],
      copyright: `Copyright © ${new Date().getFullYear()} MynaParrot SL.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    metadata: [
      {
        name: 'keywords',
          content: 'webrtc, self-hosted, on-premise, open source, video conferencing, web conference, video call, video chat, online meetings, webinar, zoom alternative, jitsi alternative, BigBlueButton alternative, wordpress webrtc, joomla webrtc, moodle webrtc, online class, free webrtc, video conferencing api, video conferencing sdk'
      }
    ],
  } satisfies Preset.ThemeConfig,
};

export default config;
