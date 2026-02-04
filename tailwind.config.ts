/** @type {import('tailwindcss').Config} */

/**
 * Konfigurasi Tailwind CSS (Legacy/Compatibility Mode)
 * 
 * Meskipun menggunakan Tailwind v4, file ini tetap dipertahankan untuk:
 * 1. Kompatibilitas dengan ekstensi editor (seperti IntelliSense).
 * 2. Menyediakan konfigurasi tema kustom yang spesifik (extend).
 * 3. Dipanggil melalui directive `@config` di file CSS utama.
 * 
 * Di Tailwind v4, banyak konfigurasi default sudah otomatis terdeteksi,
 * namun kustomisasi spesifik proyek (warna, font, animasi) disarankan
 * tetap didefinisikan secara eksplisit jika kompleks.
 */
module.exports = {
    // Mode gelap menggunakan class 'dark' pada elemen HTML
    darkMode: ["class"],

    // Menentukan file mana yang akan dipindai untuk class Tailwind
    content: [
        "./pages/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./app/**/*.{ts,tsx}",
        "./src/**/*.{ts,tsx}",
    ],

    theme: {
        // Konfigurasi container default agar selalu di tengah
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },

        // Memperluas (extend) tema default
        extend: {
            // Definisi warna menggunakan variabel CSS (CSS Variables)
            // Ini memungkinkan perubahan tema dinamis tanpa rebuild
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
            },

            // Kustomisasi border radius
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },

            // Definisi keyframes untuk animasi kustom
            keyframes: {
                "accordion-down": {
                    from: { height: 0 },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: 0 },
                },
            },

            // Utilitas animasi siap pakai
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
        },
    },

    // Plugin tambahan
    plugins: [require("tailwindcss-animate")],
}
