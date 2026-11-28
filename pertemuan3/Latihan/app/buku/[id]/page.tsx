
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarBuku } from '../../../data/buku';
import TombolSimpan from '@/components/TombolSimpan';

export const instant = false;

export default async function DetailBukuPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const buku = daftarBuku.find(
    (item) => item.id === id
  );

  if (!buku) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/buku"
        className="inline-block text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        &larr; Kembali ke Katalog
      </Link>

      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-100 text-4xl">
            {buku.ikon}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${buku.status === 'Tersedia'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
              }`}
          >
            {buku.status}
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          {buku.judul}
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Penulis: {buku.penulis}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Tahun Terbit</p>
            <p className="mt-1 font-semibold text-slate-900">
              {buku.tahun}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Kategori</p>
            <p className="mt-1 font-semibold text-slate-900">
              {buku.kategori}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-bold text-slate-900">
            Ringkasan Buku
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {buku.ringkasan}
          </p>
        </div>

        <div className="mt-6 rounded-xl bg-slate-50 p-5">
          <h2 className="font-bold text-slate-900">
            Lokasi Rak Buku
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Buku dapat ditemukan di bagian rak kategori {buku.kategori}.
          </p>
        </div>
      </section>
      <div className="mt-6 border-t border-slate-100 pt-6">
        <TombolSimpan judulBuku={buku.judul} />
      </div>
    </div>
  );
}
