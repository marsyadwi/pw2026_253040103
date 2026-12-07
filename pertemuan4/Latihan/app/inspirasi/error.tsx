"use client";

import { useEffect } from "react";

export default function ErrorInspirasi({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <h2 className="text-lg font-bold text-red-800">Gagal memuat resep</h2>
        <p className="mt-2 text-sm text-red-700">
          Periksa koneksi internet, lalu coba muat ulang.
        </p>
        <button
          className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
          onClick={() => retry()}
          type="button"
        >
          Coba lagi
        </button>
      </div>
    </main>
  );
}
