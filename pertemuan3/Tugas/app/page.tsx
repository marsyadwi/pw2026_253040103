
import Link from 'next/link';
import Image from 'next/image';
import { daftarFilm } from '../data/film';

export default function HomePage() {
  const filmPilihan = daftarFilm.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#efcbd8] bg-[linear-gradient(135deg,#fff0f4_0%,#fffaf7_48%,#eee8f7_100%)] p-8 shadow-[0_24px_55px_-32px_rgba(153,87,122,.75)] md:p-12">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/55" />
        <div className="absolute right-10 top-8 h-20 w-20 rounded-full bg-[#f7b7a8]/25 blur-sm" />
        <div className="absolute bottom-6 right-28 flex h-14 w-14 items-center justify-center rounded-full border border-[#dfb5c7] bg-white/70 text-3xl text-[#c66f96] shadow-lg shadow-pink-100/60">♡</div>
        <div className="absolute right-6 top-24 hidden rotate-12 flex-col gap-2 md:flex">
          <div className="h-2 w-16 rounded-full bg-[#c66f96]/30" />
          <div className="ml-4 h-2 w-10 rounded-full bg-[#a99ac8]/40" />
          <div className="h-2 w-14 rounded-full bg-[#f4bdaf]/50" />
        </div>
        <span className="relative rounded-full bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a65d7e] shadow-sm">
          Koleksi pilihan
        </span>
        <h1 className="relative mt-5 max-w-3xl text-4xl font-black leading-tight text-[#58354b] md:text-6xl">
          Temukan cerita yang <span className="text-[#c8799a]">membuat hatimu berbunga.</span>
        </h1>
        <p className="relative mt-5 max-w-xl text-lg leading-relaxed text-[#806777]">
          Jelajahi film drama, sci-fi, animasi, thriller, dan komedi dalam katalog mini CinePedia.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <Link href="/film" className="rounded-full bg-[#b85f87] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(184,95,135,.75)] transition hover:-translate-y-0.5 hover:bg-[#9e5073]">
            Jelajahi katalog
          </Link>
          <Link href="/tentang" className="rounded-full border border-[#dcb7c7] bg-white/75 px-6 py-3 text-sm font-bold text-[#7b3f62] shadow-sm transition hover:bg-white">
            Tentang kami
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b85f87]">✦ Rekomendasi</p>
            <h2 className="mt-1 text-2xl font-black text-[#58354b]">Film Pilihan Minggu Ini</h2>
          </div>
          <Link href="/film" className="text-sm font-bold text-[#9d5c7c] hover:text-[#743d5a]">Lihat semua →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {filmPilihan.map((film) => (
            <Link key={film.id} href={`/film/${film.id}`} className="group overflow-hidden rounded-[1.4rem] border border-[#ead3dc] bg-white transition hover:-translate-y-1 hover:border-[#d9aec0] hover:shadow-[0_18px_40px_-22px_rgba(184,95,135,.48)]">
              <div className="relative aspect-[2/3] overflow-hidden bg-[#f7e7ed]">
                <Image
                  src={film.poster}
                  alt={`Poster film ${film.judul}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-[#58354b] group-hover:text-[#a65d7e]">{film.judul}</h3>
                <p className="mt-1 text-xs text-[#967887]">{film.sutradara} · {film.tahun}</p>
                <span className="mt-4 inline-block rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-[#9d5c7c]">{film.kategori}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
