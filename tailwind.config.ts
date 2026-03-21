import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'rune-float': 'runeFloat 8s ease-in-out infinite',
        'flicker': 'flicker 0.5s ease-in-out infinite alternate',
        'torch-pulse': 'torchPulse 2s ease-in-out infinite',
        'particle-float': 'particleFloat 6s ease-in-out infinite',
        'mist-drift': 'mistDrift 20s ease-in-out infinite',
        'slime-breathe': 'slimeBreathe 2s ease-in-out infinite',
        'stat-pop': 'statPop 0.3s ease',
        'word-pop': 'wordPop 0.3s ease',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        runeFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.1' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)', opacity: '0.2' },
        },
        flicker: {
          '0%': { transform: 'translateX(-50%) scale(1) rotate(-1deg)', opacity: '0.9' },
          '100%': { transform: 'translateX(-50%) scale(1.05) rotate(1deg)', opacity: '1' },
        },
        torchPulse: {
          '0%, 100%': { opacity: '0.4', transform: 'translateX(-50%) scale(1)' },
          '50%': { opacity: '0.6', transform: 'translateX(-50%) scale(1.02)' },
        },
        particleFloat: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)', opacity: '0.3' },
          '50%': { transform: 'translateY(-20px) translateX(10px)', opacity: '0.6' },
        },
        mistDrift: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(15px)' },
        },
        slimeBreathe: {
          '0%, 100%': { transform: 'scaleY(1) scaleX(1) translateY(0)' },
          '50%': { transform: 'scaleY(0.95) scaleX(1.05) translateY(-3px)' },
        },
        statPop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
          '100%': { transform: 'scale(1)' },
        },
        wordPop: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.1)', opacity: '0.7' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config