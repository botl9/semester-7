/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        win: {
          bg: '#ece9d8',
          surface: '#ffffff',
          border: '#808080',
          btn: '#d4d0c8',
          title: '#000080',
          highlight: '#0000cc',
        },
      },
    },
  },
  plugins: [],
};
