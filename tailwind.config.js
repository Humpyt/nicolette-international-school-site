import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neutral: colors.stone, // Standardizing on Stone as the neutral gray
                gold: {
                    DEFAULT: '#F97316',
                    light: '#FCD9B8',
                    dark: '#B45309',
                },
                scrollbar: {
                    thumb: '#650D0F',      // educave-800
                    track: '#f3f4f6',      // gray-100
                    thumbHover: '#4F0A0B', // educave-900
                },
                educave: {
                    975: '#160203', // Deepest maroon-black
                    950: '#280506', // Dark footer background
                    925: '#3B0708', // Deep section background
                    900: '#4F0A0B', // Darkest background
                    800: '#650D0F', // Primary brand color (heritage maroon)
                    700: '#7C1113', // Signature maroon
                    600: '#8A2629',
                    500: '#9E4043',
                    400: '#B96A6C',
                    300: '#D49B9D',
                    200: '#E5C4C5',
                    100: '#F3E2E2', // Light rose bg
                    50: '#FAF5F3',  // Warm cream background
                    accent: '#F97316',
                }
            },
            fontFamily: {
                sans: ['"Quicksand"', 'sans-serif'],
                serif: ['"Cardo"', 'serif'],
            },
            animation: {
                'spin-slow': 'spin 12s linear infinite',
                'marquee': 'marquee 60s linear infinite',
                'scroll': 'scroll 240s linear infinite',
                'scroll-reverse': 'scroll-reverse 240s linear infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-100%)' },
                },
                scroll: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'scroll-reverse': {
                    '0%': { transform: 'translateX(-50%)' },
                    '100%': { transform: 'translateX(0%)' },
                }
            }
        },
    },
    plugins: [],
}
