import Link from "next/link";

export default function ResepTidakDitemukan() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-stone-200 bg-white p-8 text-center">
        <h1 className="text-2xl font-bold text-stone-900">Resep tidak ditemukan</h1>
        <p className="mt-2 text-stone-600">
          Resep yang dicari tidak tersedia atau ID-nya tidak valid.
        </p>
        <Link
          className="mt-5 inline-block font-semibold text-amber-900 underline underline-offset-4"
          href="/inspirasi"
        >
          Kembali ke daftar resep
        </Link>
      </div>
    </main>
  );
}
