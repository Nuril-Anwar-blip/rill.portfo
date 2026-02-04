# Panduan Proyek Portfolio (rill-portfo)

Proyek ini telah dikonfigurasi dengan struktur yang sama dengan **v2.portfolio-aafrzl.my.id**, namun menggunakan **teknologi terbaru** (State of the Art) per tahun 2026.

## Teknologi Utama (Versi Terbaru)

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Library UI**: React 19 (Server Components, Actions)
- **Styling**: Tailwind CSS v4 (Engine baru berbasis Rust/Lightning CSS)
- **Animasi**: Framer Motion v12, GSAP, Locomotive Scroll v5
- **3D**: Three.js r160+, React Three Fiber v9

## Perbedaan Struktur dengan v2

Meskipun strukturnya mirip, ada beberapa perbedaan karena pembaruan teknologi:

1.  **Tailwind CSS v4**:
    -   Tidak lagi bergantung sepenuhnya pada `tailwind.config.ts`.
    -   Konfigurasi tema utama kini terintegrasi langsung di CSS (`app/globals.css`) menggunakan directive `@theme`.
    -   File `tailwind.config.ts` tetap ada untuk kompatibilitas backward dan konfigurasi kompleks, dan dipanggil via `@config` di dalam CSS.
    -   Menggunakan `@tailwindcss/postcss` plugin di `postcss.config.js`.

2.  **React 19**:
    -   Menggunakan Hooks & API terbaru. Pastikan library pihak ketiga kompatibel (sudah diupdate ke versi latest).

## Instalasi

### 1. Install Dependensi
Karena menggunakan versi terbaru yang mungkin memiliki dependensi peer yang ketat (seperti React 19), disarankan menggunakan flag `--legacy-peer-deps` jika menggunakan npm:

```bash
npm install --legacy-peer-deps
```

### 2. Menjalankan Server
```bash
npm run dev
```

## Struktur Folder

- **`actions/`**: Server Actions.
- **`app/`**: App Router (Next.js 16).
- **`components/`**: Komponen UI.
- **`lib/`**: Utilitas (Shadcn compatible).
- **`public/`**: Aset statis.

## Konfigurasi Styling
Jika Anda ingin mengubah warna atau font:
- Cek `app/globals.css`. Di Tailwind v4, variabel CSS didefinisikan di dalam blok `@theme` atau `:root`.
- File `tailwind.config.ts` masih berfungsi untuk definisi `extend` yang spesifik dari proyek lama.

---
**Catatan**: Proyek ini kosong dari konten portfolio. Silakan mulai membangun komponen Anda di folder `components` dan halaman di `app`.
