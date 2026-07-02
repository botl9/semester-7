import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';
import AstroPWA from '@vite-pwa/astro';
import sentry from '@sentry/astro';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://sem7.ufraan.dev',
  security: {
    checkOrigin: false,
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    svelte(),
    tailwind(),
    AstroPWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Semester 7',
        short_name: 'Sem7',
        description: 'Semester 7 academic dashboard',
        theme_color: '#000080',
        background_color: '#ece9d8',
        display: 'standalone',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
      },
    }),
    sentry({
      project: 'semester-7',
      org: 'ufraaan',
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
  ],
  output: 'server',
  adapter: vercel(),
});
