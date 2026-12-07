import KatalogMenuClient from "./component/KatalogMenuClient";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
          KopiKampus
        </p>
        <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
          Katalog Menu
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Jelajahi menu, tambahkan pilihan baru, atau perbarui harga melalui
          Route Handler.
        </p>
      </header>
      <KatalogMenuClient />
    </main>
  );
}
