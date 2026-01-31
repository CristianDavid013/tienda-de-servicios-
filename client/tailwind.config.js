/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Open Sans"', 'sans-serif'],
                display: ['"Montserrat"', 'sans-serif'],
            },
            colors: {
                green: {
                    500: '#1dbf73',
                    600: '#19a463',
                    700: '#158c54',
                }
            }
        },
    },
    plugins: [],
}
