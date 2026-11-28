import type { ReactNode } from 'react';
import { Suspense } from 'react';
import { Geist } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'CinePedia — Katalog Film',
  description: 'Katalog film mini menggunakan Next.js 16 dan App Router.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 md:px-8">
          {children}
        </main>

        <footer className="border-t border-pink-100/80 bg-white/70 py-5 text-center text-sm text-pink-950/60 backdrop-blur">
          CinePedia &copy; 2026 — Tugas Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}