
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { daftarFilm } from '../../../data/film';
import TombolSimpan from '@/components/TombolSimpan';

export const instant = false;

export default async function DetailFilmPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const film = daftarFilm.find(
    (item) => item.id === id
  );

  if (!film) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/film"
        className="inline-block text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        &larr; Kembali ke Katalog Film
      </Link>

      <section className="rounded-[1.8rem] border border-[#ead3dc] bg-white p-5 shadow-[0_24px_55px_-32px_rgba(184,95,135,.55)] md:p-8">
        <div className="grid gap-8 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-[240px] overflow-hidden rounded-xl bg-[#f7e7ed] shadow-md md:mx-0">
            <Image
              src={film.poster}
              alt={`Poster film ${film.judul}`}
              fill
              sizes="(max-width: 768px) 100vw, 240px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0">
            <div className="flex justify-end">
              <span className="rounded-full border border-[#efcfd9] bg-[#fff3f6] px-3 py-1 text-xs font-bold text-[#9d5c7c]">
                {film.status}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black text-[#58354b]">
              {film.judul}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Sutradara: {film.sutradara}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-pink-50/70 p-4">
                <p className="text-xs text-slate-500">Tahun Rilis</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {film.tahun}
                </p>
              </div>

              <div className="rounded-2xl bg-[#f3effa] p-4">
                <p className="text-xs text-slate-500">Kategori</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {film.kategori}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-bold text-slate-900">
                Sinopsis
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {film.ringkasan}
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-5">
              <h2 className="font-bold text-slate-900">
                Informasi Film
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Film ini termasuk dalam koleksi kategori {film.kategori}.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="mt-6 border-t border-slate-100 pt-6">
        <TombolSimpan judulFilm={film.judul} />
      </div>
    </div>
  );
}
