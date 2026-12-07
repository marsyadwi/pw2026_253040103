import { NextResponse } from "next/server";
import { findProduct, removeProduct, updateProduct } from "@/lib/products";
import { readJson, validateInput } from "@/lib/product-validation";

type RouteContext = { params: Promise<{ id: string }> };

function parseId(value: string) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const id = parseId((await params).id);
  const product = id === null ? undefined : findProduct(id);
  if (!product) {
    return NextResponse.json({ message: "Produk tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ data: product });
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const id = parseId((await params).id);
  if (id === null || !findProduct(id)) {
    return NextResponse.json({ message: "Produk tidak ditemukan." }, { status: 404 });
  }

  const parsed = await readJson(request);
  if ("error" in parsed) {
    return NextResponse.json({ message: parsed.error }, { status: 400 });
  }

  const validation = validateInput(parsed.body, true);
  if (!validation.input || validation.error) {
    return NextResponse.json({ message: validation.error }, { status: 400 });
  }

  const data = updateProduct(id, validation.input);
  return NextResponse.json({ message: "Produk berhasil diperbarui.", data });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const id = parseId((await params).id);
  if (id === null || !removeProduct(id)) {
    return NextResponse.json({ message: "Produk tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ message: "Produk berhasil dihapus." });
}
