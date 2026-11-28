import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="rounded-2xlborderborder-slate-200bg-whitep-10text-center">
            <p className="text-4xlfont-boldtext-slate-900">404</p>
            <h1 className="mt-3text-xlfont-boldtext-slate-900">
                HalamanatauBukuTidakDitemukan
            </h1>
            <p className="mt-2text-smtext-slate-600">
                Maaf,alamatyangkamubukatidaktersediaataubukuyangdicaritidak adadikatalogperpustakaan.
            </p>
            <Link href="/buku" className="mt-6inline-blockrounded-lgbg-slate-900px-5py-2.5text-smfont-semiboldtext-whitetransitionhover:bgslate-800" >
                KembalikeKatalogBuku
            </Link>
        </div>
    );
}