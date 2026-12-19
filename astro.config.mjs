import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.getlantis.ai',
  integrations: [
    starlight({
      title: 'Lantis Docs',
      favicon: '/favicon.png',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español' },
        zh: { label: '简体中文', lang: 'zh-CN' },
      },
      customCss: ['./src/styles/docs.css'],
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      sidebar: [
        {
          label: 'Get started', translations: { 'zh-CN': '开始使用', es: 'Primeros pasos' },
          items: ['index', 'quickstart', 'guides/authentication', 'guides/usage-and-cost', 'guides/errors'],
        },
        {
          label: 'Coding agents', translations: { 'zh-CN': '接入编程助手', es: 'Asistentes de programación' },
          items: ['codex', 'codex/start', 'claude-code', 'opencode', 'cc-switch'].map(name => `guides/clients/${name}`),
        },
        {
          label: 'Legal', translations: { 'zh-CN': '法律与政策', es: 'Legal y políticas' },
          items: ['terms', 'privacy-policy', 'usage-policy', 'user-agreement'],
        },
      ],
    }),
  ],
});
