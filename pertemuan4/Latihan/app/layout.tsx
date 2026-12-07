import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KopiKampus",
  description: "Katalog menu dan inspirasi resep KopiKampus.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-amber-50/40 text-stone-900">
        {children}
        <footer className="border-t border-stone-200 px-4 py-5 text-center text-sm text-stone-500">
          KopiKampus · Data resep dari DummyJSON
        </footer>
      </body>
    </html>
  );
}
