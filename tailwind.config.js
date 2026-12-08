/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#c9a96e',
                    dark: '#b09055',
                    light: '#dfc08e',
                },
                navy: '#1a2744',
                ink: '#0b1226',
                cream: '#faf6ee',
                'background-light': '#faf6ee',
                brand: {
                    navy: '#1a2744',
                    'navy-light': '#243561',
                },
            },
            fontFamily: {
                heading: ['Outfit', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
                sans: [
                    'Inter',
                    'ui-sans-serif',
                    'system-ui',
                    'sans-serif',
                ],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gold-sheen': 'linear-gradient(135deg, #b8913f 0%, #e8cf8f 45%, #c9a96e 60%, #a67c2e 100%)',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
        },
    },
    plugins: [],
}
