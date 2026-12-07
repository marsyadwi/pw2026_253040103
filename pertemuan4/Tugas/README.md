# BeautyCare — Katalog Skincare

Proyek tugas terstruktur Pertemuan 4: katalog skincare Next.js 16 dengan gaya
editorial, warna lembut, dan tampilan responsif.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Katalog skincare yang dapat
dikelola memakai Route Handler internal untuk fitur tambah, ubah, dan hapus.
Bagian Beauty Notes di bawah katalog menampilkan data beauty dari API publik
gratis [DummyJSON](https://dummyjson.com/docs/products) yang diambil oleh Server
Component. Data katalog disimpan di memori server, jadi produk yang diubah akan
kembali ke contoh awal setelah server dimulai ulang.

## Fitur dan endpoint

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| `GET` | `/api/products` | Daftar produk; opsional `?q=serum&kategori=Serum` |
| `POST` | `/api/products` | Tambah produk dengan `name`, `category`, dan `price`; `description` opsional |
| `GET` | `/api/products/:id` | Detail produk; ID yang tidak ditemukan mengembalikan `404` |
| `PATCH` | `/api/products/:id` | Perbarui satu atau lebih field produk |
| `DELETE` | `/api/products/:id` | Hapus produk |

Validasi body mengembalikan `400 Bad Request` untuk JSON atau input yang tidak
valid. Koleksi Postman yang dapat diimpor tersedia di
[`postman/BeautyCare.postman_collection.json`](./postman/BeautyCare.postman_collection.json).
Koleksi itu menguji GET daftar, POST, GET detail, PATCH, DELETE, input tidak
valid (`400`), dan ID yang tidak ditemukan (`404`).

## Laporan singkat

- Tangkapan layar web: simpan gambar halaman katalog pada `laporan/beautycare.png`.
- Bukti uji Postman: jalankan seluruh request di koleksi, lalu simpan tangkapan
  layar hasil **Test Results** pada `laporan/postman-tests.png`.
- Bukti endpoint manual: request GET, POST, PATCH, DELETE, kasus validasi 400,
  dan kasus ID 404 dicantumkan pada koleksi Postman.
- Penyimpanan data memakai memori server (tanpa database); restart server akan
  mengembalikan produk contoh.

## Teknologi

- Next.js 16 App Router, React, TypeScript, dan CSS.
- Server Component + Fetch API untuk data publik DummyJSON.
- Client Component untuk pencarian, filter, tambah, ubah, dan hapus produk.
- Route Handler untuk CRUD dan validasi input.
