'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/buku', label: 'Katalog Film' },
  { href: '/tentang', label: 'Tentang' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-[#edcfd9] bg-[#fffaf7]/90 shadow-[0_8px_30px_-24px_rgba(157,92,124,.8)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="text-xl font-black tracking-tight text-[#7b3f62]">
          <span className="mr-2 text-pink-400">✿</span>CinePedia
        </Link>

        <ul className="flex items-center gap-2">
          {daftarLink.map((item) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    aktif
                      ? 'bg-[#9d5c7c] text-white shadow-md shadow-pink-200/60'
                      : 'text-[#765768] hover:bg-pink-50 hover:text-[#7b3f62]'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
