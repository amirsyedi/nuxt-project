import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        brand: '#2b2d42',
        brand_muted: '#8d99ae',
        brand_bg: '#edf2f4',
        brand_side: '#2b2d42',
        blue: {
          50: '#edf2f4',
          100: '#edf2f4',
          200: '#d9dee6',
          300: '#b8c0ce',
          400: '#8d99ae',
          500: '#8d99ae',
          600: '#2b2d42',
          700: '#242638',
          800: '#1d1f2e',
          900: '#161824',
        },
      },
    },
  },
}
