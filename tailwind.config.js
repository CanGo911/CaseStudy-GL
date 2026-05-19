/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: '#c8f065',
        'accent-dark': '#1a2200',
        s0: '#070707',
        s1: '#0f0f0f',
        s2: '#171717',
        s3: '#202020',
        s4: '#2a2a2a',
        s5: '#353535',
        t1: '#f2f2f2',
        t2: '#9a9a9a',
        t3: '#555555',
        ok:   '#4ade80',
        warn: '#fbbf24',
        err:  '#f87171',
        info: '#60a5fa',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      fontSize: {
        '2xs': ['10px', '14px'],
        xs:    ['11px', '16px'],
        sm:    ['12px', '18px'],
        base:  ['13px', '20px'],
        md:    ['14px', '20px'],
        lg:    ['16px', '24px'],
        xl:    ['20px', '28px'],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '10px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        sm:    '0 1px 3px rgba(0,0,0,0.4)',
        modal: '0 24px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)',
      },
    },
  },
  plugins: [],
}
