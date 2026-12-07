type PublicProduct = {
  id: number;
  title: string;
  category: string;
  description: string;
  price: number;
  brand?: string;
  rating: number;
  thumbnail: string;
};

export type BeautyInspiration = Pick<
  PublicProduct,
  "id" | "title" | "category" | "description" | "price" | "brand" | "rating"
> & { image: string };

function isPublicProduct(value: unknown): value is PublicProduct {
  if (typeof value !== "object" || value === null) return false;
  const product = value as Record<string, unknown>;
  return (
    typeof product.id === "number" &&
    typeof product.title === "string" &&
    typeof product.category === "string" &&
    typeof product.description === "string" &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    typeof product.rating === "number" &&
    Number.isFinite(product.rating) &&
    typeof product.thumbnail === "string" &&
    (!("brand" in product) || typeof product.brand === "string")
  );
}

export async function getBeautyInspiration(): Promise<{
  products: BeautyInspiration[];
  error: string | null;
}> {
  try {
    const response = await fetch("https://dummyjson.com/products/category/beauty?limit=4", {
      cache: "no-store",
      signal: AbortSignal.timeout(7000),
    });

    if (!response.ok) {
      return {
        products: [],
        error: `Beauty picks belum bisa dimuat (HTTP ${response.status}).`,
      };
    }

    const result: unknown = await response.json();
    if (
      typeof result !== "object" ||
      result === null ||
      !("products" in result) ||
      !Array.isArray(result.products) ||
      !result.products.every(isPublicProduct)
    ) {
      return { products: [], error: "Format beauty picks dari API tidak valid." };
    }

    return {
      products: result.products.map((product) => ({
        id: product.id,
        title: product.title,
        category: product.category,
        description: product.description,
        price: product.price,
        brand: product.brand,
        rating: product.rating,
        image: product.thumbnail,
      })),
      error: null,
    };
  } catch (cause) {
    const detail =
      cause instanceof DOMException && cause.name === "TimeoutError"
        ? "Permintaan API inspirasi melewati batas waktu."
        : "Data inspirasi sedang tidak dapat dijangkau.";
    return { products: [], error: detail };
  }
}
