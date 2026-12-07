import { NextResponse } from "next/server";
import { deleteMenu, getMenuById, updateMenuPrice } from "@/app/lib/menu";

type PriceRequest = {
  harga?: unknown;
};

function isPriceRequest(value: unknown): value is PriceRequest {
  return typeof value === "object" && value !== null;
}

function parseId(id: string) {
  const parsed = Number(id);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const menuId = parseId(id);
  const menu = menuId === null ? undefined : getMenuById(menuId);

  if (!menu) {
    return NextResponse.json({ pesan: "Menu tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ data: menu });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const menuId = parseId(id);

  if (menuId === null || !getMenuById(menuId)) {
    return NextResponse.json({ pesan: "Menu tidak ditemukan." }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
    }
    throw error;
  }

  if (!isPriceRequest(body)) {
    return NextResponse.json({ pesan: "Data harga tidak valid." }, { status: 400 });
  }

  const harga = Number(body.harga);
  if (!Number.isFinite(harga) || harga <= 0) {
    return NextResponse.json(
      { pesan: "Harga harus berupa angka lebih dari 0." },
      { status: 400 },
    );
  }

  const data = updateMenuPrice(menuId, harga);
  return NextResponse.json({ pesan: "Harga menu berhasil diperbarui.", data });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const menuId = parseId(id);

  if (menuId === null || !deleteMenu(menuId)) {
    return NextResponse.json({ pesan: "Menu tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ pesan: "Menu berhasil dihapus." });
}
