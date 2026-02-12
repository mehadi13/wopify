/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Shopify Polaris-like colors
                polaris: {
                    bg: '#f6f6f7',
                    sidebar: '#1a1c1d',
                    primary: '#008060',
                    border: '#e1e3e5',
                    text: '#202223',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
