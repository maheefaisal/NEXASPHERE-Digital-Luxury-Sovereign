/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                prestige: ['Cinzel', 'serif'],
                body: ['Inter', 'sans-serif'],
            },
            colors: {
                onyx: '#0A0A0A',
                obsidian: '#1A1A1A',
                'liquid-gold': '#D4AF37',
                'electric-teal': '#00F5FF',
            },
        },
    },
    plugins: [],
}
