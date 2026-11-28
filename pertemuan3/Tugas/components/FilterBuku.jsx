'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const kategoriBuku = [
  'Semua',
  'Drama',
  'Sci-Fi',
  'Animasi',
  'Thriller',
  'Komedi',
];

export default function FilterBuku({ daftarBuku }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const bukuDitampilkan =
    kategoriAktif === 'Semua'
      ? daftarBuku
      : daftarBuku.filter((buku) => buku.kategori === kategoriAktif);

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {kategoriBuku.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${
              kategoriAktif === kategori
                ? 'border-[#b85f87] bg-[#b85f87] text-white shadow-[0_10px_22px_-12px_rgba(184,95,135,.8)]'
                : 'border-[#ead3dc] bg-white/80 text-[#806777] hover:border-[#c66f96] hover:bg-[#fff3f6]'
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bukuDitampilkan.map((buku) => (
          <div
            key={buku.id}
            className="flex flex-col justify-between overflow-hidden rounded-[1.4rem] border border-[#ead3dc] bg-white transition hover:-translate-y-1 hover:border-[#d4a8bb] hover:shadow-[0_18px_40px_-22px_rgba(184,95,135,.48)]"
          >
            <div className="relative aspect-[2/3] overflow-hidden bg-[#f7e7ed]">
              <Image
                src={buku.poster}
                alt={`Poster film ${buku.judul}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-300 hover:scale-105"
              />
            </div>

            <div>
              <div className="flex items-center justify-end px-5 pt-5">
                <span className="rounded-full border border-[#efcfd9] bg-[#fff3f6] px-2.5 py-1 text-xs font-medium text-[#9d5c7c]">
                  {buku.status}
                </span>
              </div>

              <h2 className="mt-4 px-5 text-lg font-semibold text-[#58354b]">
                {buku.judul}
              </h2>

              <p className="mt-0.5 px-5 text-xs text-[#967887]">
                {buku.penulis} ({buku.tahun})
              </p>

              <p className="mt-2 px-5 text-sm text-[#806777]">
                {buku.ringkasan}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#efdde4] px-5 py-4">
              <span className="text-xs font-medium text-[#967887]">
                {buku.kategori}
              </span>

              <Link
                href={`/buku/${buku.id}`}
                className="rounded-full bg-[#b85f87] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-pink-100 transition hover:bg-[#9e5073]"
              >
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
