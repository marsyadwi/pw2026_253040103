import { NextResponse } from "next/server";
import { createMenu, getSemuaMenu } from "@/app/lib/menu";

type MenuRequest = {
  nama?: unknown;
  kategori?: unknown;
  harga?: unknown;
};

function isMenuRequest(value: unknown): value is MenuRequest {
  return typeof value === "object" && value !== null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get("cari") ?? "").trim().toLowerCase();
  const kategori = (searchParams.get("kategori") ?? "").trim().toLowerCase();

  const data = getSemuaMenu().filter((menu) => {
    const cocokNama = menu.nama.toLowerCase().includes(kataKunci);
    const cocokKategori =
      !kategori || kategori === "semua" || menu.kategori.toLowerCase() === kategori;
    return cocokNama && cocokKategori;
  });

  return NextResponse.json({ total: data.length, data });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
    }
    throw error;
  }

  if (!isMenuRequest(body)) {
    return NextResponse.json({ pesan: "Data menu tidak valid." }, { status: 400 });
  }

  const nama = typeof body.nama === "string" ? body.nama.trim() : "";
  const kategori =
    typeof body.kategori === "string" && body.kategori.trim()
      ? body.kategori.trim()
      : "Kopi";
  const harga = Number(body.harga);

  if (!nama || !Number.isFinite(harga) || harga <= 0) {
    return NextResponse.json(
      { pesan: "Nama menu dan harga lebih dari 0 wajib diisi." },
      { status: 400 },
    );
  }

  const data = createMenu({ nama, kategori, harga });
  return NextResponse.json(
    { pesan: "Menu berhasil ditambahkan.", data },
    { status: 201 },
  );
}
