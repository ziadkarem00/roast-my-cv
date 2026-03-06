/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: '#ffffff',
                    secondary: '#f7f7f5',
                    surface: '#fafaf9',
                },
                border: {
                    DEFAULT: '#e5e4e0',
                    strong: '#c9c8c3',
                },
                txt: {
                    primary: '#1a1917',
                    secondary: '#57534e',
                    muted: '#a8a29e',
                },
                accent: {
                    DEFAULT: '#dc2626',
                    soft: '#fef2f2',
                },
                success: '#16a34a',
                warning: '#d97706',
            },
            fontFamily: {
                display: ['"Playfair Display"', 'serif'],
                body: ['"DM Sans"', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            fontSize: {
                'hero': ['72px', { lineHeight: '1.05', letterSpacing: '-2px', fontWeight: '700' }],
                'section': ['28px', { lineHeight: '1.3', fontWeight: '600' }],
                'score': ['96px', { lineHeight: '1', letterSpacing: '-3px', fontWeight: '700' }],
                'label': ['11px', { lineHeight: '1', letterSpacing: '1.5px', fontWeight: '600' }],
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                progressSlide: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(400%)' },
                },
                fadeText: {
                    '0%, 100%': { opacity: '0' },
                    '15%, 85%': { opacity: '1' },
                },
            },
            animation: {
                'fade-in': 'fadeIn 0.4s ease forwards',
                'progress-slide': 'progressSlide 1.8s ease-in-out infinite',
                'fade-text': 'fadeText 2.5s ease-in-out',
            },
        },
    },
    plugins: [],
}
