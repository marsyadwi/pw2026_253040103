
export default function TentangPage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[1.8rem] border border-[#ead3dc] bg-[linear-gradient(135deg,#fff1f5,#fffaf7_55%,#eee9f6)] p-8 shadow-[0_24px_55px_-32px_rgba(184,95,135,.55)]">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border-[20px] border-white/60" />
        <span className="inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-[#a65d7e]">
          Tentang Kami
        </span>

        <h1 className="mt-4 text-3xl font-black text-[#58354b]">
          CinePedia
        </h1>

        <p className="mt-3 max-w-2xl leading-relaxed text-[#806777]">
          CinePedia adalah katalog film mini yang dibuat untuk membantu
          pengunjung menjelajahi pilihan film berdasarkan kategori dan membaca sinopsis singkat.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#58354b]">
          Tujuan CinePedia
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-[#806777]">
          CinePedia dibuat untuk mempraktikkan routing, layout, dynamic route,
          komponen client, dan nested layout pada Next.js App Router.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#58354b]">
          Layanan Kami
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.4rem] border border-pink-100 bg-white p-5">
            <div className="text-3xl">📚</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Katalog Film
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Menampilkan berbagai koleksi film berdasarkan kategori.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-3xl">🔍</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Informasi Film
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Menyediakan informasi judul, sutradara, tahun, dan sinopsis.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-3xl">📍</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Detail Koleksi
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Membantu pengunjung membuka detail film melalui route dinamis.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-3xl">📖</div>
            <h3 className="mt-3 font-semibold text-slate-900">
              Status Pemutaran
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Menampilkan status populer, klasik, atau sedang tayang.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
