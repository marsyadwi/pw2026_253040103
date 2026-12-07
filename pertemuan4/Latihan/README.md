# Pertemuan 4 — Data Fetching dan Route Handlers

Aplikasi KopiKampus menggunakan Next.js App Router untuk mengelola katalog menu
dan menampilkan inspirasi resep dari DummyJSON.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Data menu disimpan sementara
di memori server, sehingga akan kembali ke data awal ketika server dimulai ulang.

## Fitur

- Katalog menu dengan pencarian dan filter kategori melalui `GET /api/menu`.
- Menambah menu melalui `POST /api/menu`.
- Mengubah harga melalui `PATCH /api/menu/[id]` dengan body JSON `{ "harga": 20000 }`.
- Menghapus menu melalui `DELETE /api/menu/[id]`.
- Daftar inspirasi resep pada `/inspirasi` dan detail bahan serta instruksi pada
  `/inspirasi/[id]`, diambil dari DummyJSON.
- Halaman detail menampilkan UI 404 untuk ID resep yang tidak valid atau tidak
  ditemukan.

Implementasi mencakup Latihan 1 dan Latihan 2 pada modul; tugas terstruktur tidak
termasuk.
