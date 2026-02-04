/**
 * Konfigurasi PostCSS
 * 
 * PostCSS adalah tool untuk memproses CSS dengan JavaScript.
 * Di sini kita menggunakan plugin `@tailwindcss/postcss` yang diperlukan
 * agar Tailwind CSS v4 dapat berjalan sebagai plugin PostCSS.
 */
module.exports = {
    plugins: {
        "@tailwindcss/postcss": {},
    },
}
