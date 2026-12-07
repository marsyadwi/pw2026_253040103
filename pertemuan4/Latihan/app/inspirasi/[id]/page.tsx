import Link from "next/link";
import { notFound } from "next/navigation";

type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: string;
  rating: number;
};

export default async function DetailResep({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();

  const response = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: "no-store",
  });
  if (response.status === 404) notFound();
  if (!response.ok) {
    throw new Error(`Gagal memuat detail resep (HTTP ${response.status}).`);
  }

  const resep = (await response.json()) as Recipe;
  if (
    resep.id !== Number(id) ||
    !Array.isArray(resep.ingredients) ||
    !Array.isArray(resep.instructions)
  ) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
      <Link
        className="text-sm font-semibold text-amber-900 underline underline-offset-4"
        href="/inspirasi"
      >
        ← Kembali ke inspirasi resep
      </Link>
      <article className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-800">
          {resep.cuisine}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-stone-900">{resep.name}</h1>
        <p className="mt-3 text-sm text-stone-600">
          Rating {resep.rating} · Persiapan {resep.prepTimeMinutes} menit · Memasak{" "}
          {resep.cookTimeMinutes} menit · {resep.difficulty}
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-stone-900">Bahan-bahan</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-700">
            {resep.ingredients.map((bahan, index) => (
              <li key={`${index}-${bahan}`}>{bahan}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-stone-900">Cara membuat</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-stone-700">
            {resep.instructions.map((langkah, index) => (
              <li key={`${index}-${langkah}`}>{langkah}</li>
            ))}
          </ol>
        </section>
      </article>
    </main>
  );
}
