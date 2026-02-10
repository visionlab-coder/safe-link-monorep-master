export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#ff5724",
        "primary-dark": "#e64a1c",
        "neon-yellow": "#ccff00",
        "background-light": "#f8f6f5",
        "background-dark": "#1a1614",
        "surface-dark": "#26201d",
      },
      fontFamily: {
        "display": ["GmarketSans", "Space Grotesk", "Pretendard", "Noto Sans SC", "Noto Sans Thai", "sans-serif"],
        "body": ["Pretendard", "Noto Sans", "Noto Sans SC", "Noto Sans Thai", "sans-serif"],
      },
      borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'flash': 'flash 1s infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        flash: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
