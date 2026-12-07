export default function Loading() {
  return (
    <main
      aria-label="Memuat resep"
      className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8"
    >
      <p className="font-semibold text-stone-700" role="status">
        Memuat resep...
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            aria-hidden="true"
            className="h-36 animate-pulse rounded-xl bg-stone-200"
            key={index}
          />
        ))}
      </div>
    </main>
  );
}
