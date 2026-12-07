import { NextResponse } from "next/server";
import { addProduct, listProducts } from "@/lib/products";
import { readJson, validateInput } from "@/lib/product-validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = (searchParams.get("q") ?? "").trim().toLocaleLowerCase("id");
  const category = (searchParams.get("kategori") ?? "").trim().toLocaleLowerCase("id");
  const products = listProducts().filter((product) => {
    const matchesSearch =
      product.name.toLocaleLowerCase("id").includes(search) ||
      product.description.toLocaleLowerCase("id").includes(search);
    const matchesCategory =
      !category ||
      category === "semua" ||
      product.category.toLocaleLowerCase("id") === category;
    return matchesSearch && matchesCategory;
  });

  return NextResponse.json({ total: products.length, data: products });
}

export async function POST(request: Request) {
  const parsed = await readJson(request);
  if ("error" in parsed) {
    return NextResponse.json({ message: parsed.error }, { status: 400 });
  }

  const validation = validateInput(parsed.body, false);
  if (!validation.input || validation.error) {
    return NextResponse.json({ message: validation.error }, { status: 400 });
  }
  const { name, category, price, description } = validation.input;
  if (name === undefined || category === undefined || price === undefined) {
    return NextResponse.json({ message: "Nama, kategori, dan harga wajib diisi." }, { status: 400 });
  }
  const data = addProduct({ name, category, price, description });
  return NextResponse.json({ message: "Produk berhasil ditambahkan.", data }, { status: 201 });
}
