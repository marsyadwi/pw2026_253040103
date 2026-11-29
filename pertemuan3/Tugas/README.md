# Laporan Tugas Pertemuan 3 — CinePedia

## Identitas

- Mata kuliah: Pemrograman Web
- Pertemuan: 3
- Tema: Katalog film
- Framework: Next.js 16 App Router

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Halaman yang Dibuat

1. Beranda: `app/page.tsx`
2. Katalog film: `app/film/page.tsx`
3. Detail film: `app/film/[id]/page.tsx`
4. Tentang: `app/tentang/page.tsx`
5. Halaman 404: `app/not-found.tsx`

## Struktur dan Fitur

- Root layout berada di `app/layout.tsx`.
- Nested layout diterapkan pada `app/film/layout.tsx` dan `app/tentang/layout.tsx`.
- Dynamic route detail film menggunakan parameter `[id]`.
- Komponen client untuk filter kategori berada di `components/FilterFilm.jsx`.
- Komponen client untuk menyimpan film berada di `components/TombolSimpan.tsx`.
- Route tanpa data akan diarahkan ke not-found.

## Screenshot

Tambahkan tangkapan layar hasil pengujian pada bagian ini:

### Beranda
`[Tambahkan screenshot halaman /]`

### Katalog Film
`[Tambahkan screenshot halaman /film]`

### Filter Kategori
`[Tambahkan screenshot hasil filter kategori]`

### Detail Film
`[Tambahkan screenshot halaman /film/1]`

### Tentang
`[Tambahkan screenshot halaman /tentang]`

### Halaman 404
`[Tambahkan screenshot halaman route tidak tersedia atau id film tidak ditemukan]`
