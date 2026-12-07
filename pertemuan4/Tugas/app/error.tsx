"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page-shell error-page">
      <span className="eyebrow">OH, SKIN DAYS HAPPEN</span>
      <h1>Halaman belum siap.</h1>
      <p>Ada kendala saat menyiapkan katalog. Coba muat ulang, ya.</p>
      <button className="button button-dark" onClick={reset} type="button">Coba lagi ↗</button>
    </main>
  );
}
