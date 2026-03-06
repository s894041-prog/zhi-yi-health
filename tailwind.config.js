/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'dinner-primary': '#4CAF50',
                'dinner-secondary': '#FFC107',
                'dinner-accent': '#FF5722',
                'dinner-background': '#F5F5F5',
                'dinner-surface': '#FFFFFF',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
