export type ProductInput = {
  name?: unknown;
  category?: unknown;
  price?: unknown;
  description?: unknown;
};

export type ValidatedProductInput = {
  name?: string;
  category?: string;
  price?: number;
  description?: string;
};

const allowedFields = new Set(["name", "category", "price", "description"]);

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateInput(
  value: unknown,
  partial: boolean,
): { input?: ValidatedProductInput; error?: string } {
  if (!isObject(value)) return { error: "Body harus berupa object JSON." };
  if (Object.keys(value).some((key) => !allowedFields.has(key))) {
    return { error: "Body memuat field yang tidak didukung." };
  }
  if (partial && Object.keys(value).length === 0) {
    return { error: "Minimal satu field perlu diperbarui." };
  }

  const input = value as ProductInput;
  if (!partial || "name" in value) {
    if (typeof input.name !== "string" || !input.name.trim() || input.name.trim().length > 70) {
      return { error: "Nama wajib diisi dan maksimal 70 karakter." };
    }
  }
  if (!partial || "category" in value) {
    if (
      typeof input.category !== "string" ||
      !input.category.trim() ||
      input.category.trim().length > 40
    ) {
      return { error: "Kategori wajib diisi dan maksimal 40 karakter." };
    }
  }
  if (!partial || "price" in value) {
    if (
      typeof input.price !== "number" ||
      !Number.isSafeInteger(input.price) ||
      input.price <= 0
    ) {
      return { error: "Harga harus berupa bilangan bulat lebih dari 0." };
    }
  }
  if (
    "description" in value &&
    (typeof input.description !== "string" || input.description.trim().length > 180)
  ) {
    return { error: "Deskripsi wajib berupa teks maksimal 180 karakter." };
  }

  return {
    input: {
      ...("name" in value && typeof input.name === "string" ? { name: input.name.trim() } : {}),
      ...("category" in value && typeof input.category === "string"
        ? { category: input.category.trim() }
        : {}),
      ...("price" in value && typeof input.price === "number" ? { price: input.price } : {}),
      ...("description" in value && typeof input.description === "string"
        ? { description: input.description.trim() }
        : {}),
    },
  };
}

export async function readJson(request: Request) {
  try {
    return { body: await request.json() as unknown };
  } catch (cause) {
    if (cause instanceof SyntaxError) return { error: "Format JSON tidak valid." };
    throw cause;
  }
}
