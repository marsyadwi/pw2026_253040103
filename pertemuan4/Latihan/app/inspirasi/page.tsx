import Link from "next/link";

type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  prepTimeMinutes: number;
  difficulty: string;
};

type RecipesResponse = {
  recipes: Recipe[];
};

export default async function HalamanInspirasi() {
  const response = await fetch("https://dummyjson.com/recipes?limit=12", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Gagal memuat resep (HTTP ${response.status}).`);
  }

  const hasil = (await response.json()) as RecipesResponse;
  if (!Array.isArray(hasil.recipes)) {
    throw new Error("Format data resep tidak valid.");
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
              KopiKampus
            </p>
            <h1 className="mt-2 text-3xl font-bold text-stone-900">
              Inspirasi Resep Kafe
            </h1>
            <p className="mt-2 text-sm text-stone-600">
              Resep diambil dari DummyJSON. Pilih resep untuk melihat bahan-bahannya.
            </p>
          </div>
          <Link
            className="w-fit text-sm font-semibold text-amber-900 underline underline-offset-4"
            href="/"
          >
            Kembali ke katalog menu
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hasil.recipes.map((resep) => (
            <Link
              className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-700"
              href={`/inspirasi/${resep.id}`}
              key={resep.id}
            >
              <article>
                <div className="flex items-center justify-between gap-3 text-xs font-semibold text-stone-500">
                  <span>{resep.cuisine}</span>
                  <span>Rating: {resep.rating}</span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-stone-900">{resep.name}</h2>
                <p className="mt-2 text-sm text-stone-600">
                  Persiapan: {resep.prepTimeMinutes} menit · Level: {resep.difficulty}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-amber-900">
                  Lihat bahan →
                </span>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
