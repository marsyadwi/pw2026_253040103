import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="rounded-[1.8rem] border border-pink-100 bg-white p-10 text-center">
            <p className="text-4xl font-black text-[#c8799a]">404</p>
            <h1 className="mt-3 text-xl font-bold text-[#58354b]">
                Halaman atau Film Tidak Ditemukan
            </h1>
            <p className="mt-2 text-sm text-[#806777]">
                Maaf, alamat yang kamu buka tidak tersedia atau film tidak ada di katalog CinePedia.
            </p>
            <Link href="/buku" className="mt-6 inline-block rounded-full bg-[#9d5c7c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#814762]">
                Kembali ke Katalog Film
            </Link>
        </div>
    );
}