/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'safety-orange': '#FF5724',
        'safety-yellow': '#FFEB3B',
        'alert-red': '#FF3B30',
        'success-green': '#4CAF50',
        'info-blue': '#2196F3',
      },
      fontFamily: {
        display: ['Space Grotesk', 'Manrope', 'system-ui', 'sans-serif'],
        korean: ['Pretendard', 'Noto Sans KR', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
