const { dark, toVars } = require('./src/theme/palettes');

const colorKeys = Object.keys(dark);
const colors = Object.fromEntries(colorKeys.map((k) => [k, `rgb(var(--c-${k}) / <alpha-value>)`]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // text-<token> is composed dynamically by <T tone="..."/>
  safelist: colorKeys.map((k) => `text-${k}`),
  theme: {
    extend: {
      colors,
      borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1.5rem', full: '9999px' },
      fontFamily: {
        'inter-400': ['Inter_400Regular'],
        'inter-500': ['Inter_500Medium'],
        'inter-600': ['Inter_600SemiBold'],
        'inter-700': ['Inter_700Bold'],
        'inter-800': ['Inter_800ExtraBold'],
        mono: ['JetBrainsMono_500Medium'],
      },
      spacing: { margin: '1rem', gutter: '1rem', 'gutter-compact': '0.75rem' },
    },
  },
  plugins: [
    // dark palette is the default; ThemeProvider overrides these per theme with vars()
    ({ addBase }) => addBase({ ':root': toVars(dark) }),
  ],
};
