'use client';

import { useState } from 'react';

type TombolSimpanProps = {
  judulBuku: string;
};

export default function TombolSimpan({
  judulBuku,
}: TombolSimpanProps) {
  const [tersimpan, setTersimpan] = useState(false);
  const [jumlahPeminat, setJumlahPeminat] = useState(8);

  function handleKlik() {
    if (tersimpan) {
      setTersimpan(false);
      setJumlahPeminat((prev) => prev - 1);
    } else {
      setTersimpan(true);
      setJumlahPeminat((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
          tersimpan
            ? 'bg-[#a65d7e] text-white hover:bg-[#914b6b]'
            : 'border border-pink-200 text-[#7b3f62] hover:bg-pink-50'
        }`}
      >
        {        tersimpan
          ? '✓ Tersimpan di Daftar Tonton'
          : '+ Simpan ke Daftar Tonton'}
      </button>

      <span className="text-sm text-slate-600">
        {jumlahPeminat} pengguna menyimpan{' '}
        <strong>{judulBuku}</strong>
      </span>
    </div>
  );
}