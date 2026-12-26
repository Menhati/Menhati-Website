/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Primary surface / brand color — deep, official, "ministry letterhead" navy
        // Full scale on purpose: missing steps fail silently in class attributes
        // (the style just never applies) and only error inside @apply, which made
        // for confusing half-broken UI. Keep every step defined.
        navy: {
          50: '#EEF2F7',
          100: '#D3DEEA',
          200: '#A6BEDA',
          300: '#7B99C4',
          400: '#4A6FA1',
          500: '#2F5480',
          600: '#1B3A63',
          700: '#152E4F',
          800: '#122A4A',
          900: '#0A1B30',
          950: '#06111F',
        },
        // Accent — used sparingly, like foil on a certificate: seals, deadlines, badges
        gold: {
          100: '#F4E7C6',
          200: '#EAD59A',
          300: '#DEBB68',
          400: '#D3AA50',
          500: '#C89B3C',
          600: '#AF8533',
          700: '#96712A',
        },
        // Night surfaces: page, card, raised card
        night: { 950: '#060E1A', 900: '#0C182C', 800: '#101F38', 700: '#16294A' },
        // Text on night: headings, body, quiet
        snow: { DEFAULT: '#EAF0F8', 200: '#CBD6E6', 300: '#B4C3D8' },
        // WhatsApp green marks one thing only: buttons that open a chat
        wa: { DEFAULT: '#25D366', hover: '#4BE585', ink: '#04210F' },
        // Status
        live: '#5FD39A',
        closing: '#FF9B73',
      },
      fontFamily: {
        display: ['Alexandria', 'Tahoma', 'sans-serif'],
        body: ['Alexandria', 'Tahoma', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
