import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "BeautyCare — Ritual skincare untuk kulitmu",
  description:
    "Temukan skincare pilihan, susun ritual perawatan, dan rawat kulit dengan penuh cinta.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
        <footer className="site-footer">
          <a className="brand footer-brand" href="#beranda">
            <span className="brand-mark" aria-hidden="true">b.</span>
            <span>beautycare<span className="brand-dot">.</span></span>
          </a>
          <p>Rawat kulitmu, rayakan dirimu. Dibuat dengan ♡ untuk ritual kecilmu.</p>
          <span className="footer-note">© 2026 BEAUTYCARE STUDIO</span>
        </footer>
      </body>
    </html>
  );
}
