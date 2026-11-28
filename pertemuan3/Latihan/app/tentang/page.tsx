
export default function TentangPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-slate-900 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
          Tentang Kami
        </span>

        <h1 className="mt-4 text-3xl font-bold">
          BacaKampus
        </h1>

        <p className="mt-3 max-w-2xl text-slate-300">
          BacaKampus merupakan perpustakaan mini Teknik Informatika
          yang menyediakan berbagai koleksi buku untuk membantu
          mahasiswa dalam belajar dan menambah wawasan.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-slate-900">
          Tujuan BacaKampus
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          BacaKampus dibuat untuk memudahkan mahasiswa mencari
          informasi buku, melihat kategori, membaca ringkasan,
          serta mengetahui ketersediaan buku di perpustakaan.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-slate-900">
          Layanan Kami
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-3xl">📚</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Katalog Buku
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Menampilkan berbagai koleksi buku berdasarkan kategori.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-3xl">🔍</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Informasi Buku
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Menyediakan informasi judul, penulis, dan ringkasan buku.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-3xl">📍</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Lokasi Rak
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Membantu mahasiswa mengetahui lokasi penyimpanan buku.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-3xl">📖</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Status Ketersediaan
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Menampilkan status buku yang tersedia maupun dipinjam.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
