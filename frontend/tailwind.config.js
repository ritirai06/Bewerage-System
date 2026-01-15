/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                coffee: {
                    50: '#F5F1EB',
                    100: '#EBE0D6',
                    200: '#D7CCC8',
                    300: '#BCAAA4',
                    400: '#A1887F',
                    500: '#8D6E63', // Secondary
                    600: '#6D4C41',
                    700: '#5D4037',
                    800: '#4E342E',
                    900: '#3E2723', // Primary
                },
                gold: {
                    500: '#C5A065', // Accent
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            }
        },
    },
    plugins: [],
}
