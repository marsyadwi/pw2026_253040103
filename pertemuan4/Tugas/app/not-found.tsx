import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell error-page">
      <span className="eyebrow">404 · THIS PAGE IS TAKING A SELF-CARE DAY</span>
      <h1>Produk tidak ditemukan.</h1>
      <Link className="button button-dark" href="/">Kembali ke koleksi ↗</Link>
    </main>
  );
}
