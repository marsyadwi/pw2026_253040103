"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Menu } from "@/app/lib/menu";

type MenuResponse = {
  total: number;
  data: Menu[];
};

type ApiMessage = {
  pesan?: string;
};

async function fetchMenuList(search: string, category: string, signal?: AbortSignal) {
  const query = new URLSearchParams();
  if (search.trim()) query.set("cari", search.trim());
  if (category !== "Semua") query.set("kategori", category);

  const response = await fetch(`/api/menu?${query.toString()}`, { signal });
  const result = (await response.json()) as MenuResponse | ApiMessage;
  if (!response.ok) {
    throw new Error(
      "pesan" in result ? result.pesan ?? "Gagal memuat menu." : "Gagal memuat menu.",
    );
  }
  if (!("data" in result) || !Array.isArray(result.data)) {
    throw new Error("Respons daftar menu tidak valid.");
  }
  return result.data;
}

async function readApiMessage(response: Response) {
  const result = (await response.json()) as ApiMessage;
  if (!response.ok) {
    throw new Error(result.pesan ?? "Permintaan gagal diproses.");
  }
  return result;
}

export default function KatalogMenuClient() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [name, setName] = useState("");
  const [newCategory, setNewCategory] = useState("Kopi");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadMenus = useCallback(async (signal?: AbortSignal) => {
    try {
      const data = await fetchMenuList(search, category, signal);
      setError("");
      setMenus(data);
    } catch (cause) {
      if (cause instanceof DOMException && cause.name === "AbortError") return;
      setError(cause instanceof Error ? cause.message : "Gagal memuat menu.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    const controller = new AbortController();
    void fetchMenuList(search, category, controller.signal)
      .then((data) => {
        setError("");
        setMenus(data);
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Gagal memuat menu.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [category, search]);

  async function handleAddMenu(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama: name, kategori: newCategory, harga: Number(price) }),
      });
      const result = await readApiMessage(response);
      setName("");
      setPrice("");
      setMessage(result.pesan ?? "Menu berhasil ditambahkan.");
      await loadMenus();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal menambahkan menu.");
      setLoading(false);
    } finally {
      setSaving(false);
    }
  }

  async function handlePriceChange(event: FormEvent<HTMLFormElement>, id: number) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const harga = Number(formData.get("harga"));
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/menu/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ harga }),
      });
      const result = await readApiMessage(response);
      setMessage(result.pesan ?? "Harga menu berhasil diperbarui.");
      await loadMenus();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal memperbarui harga.");
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/menu/${id}`, { method: "DELETE" });
      const result = await readApiMessage(response);
      setMessage(result.pesan ?? "Menu berhasil dihapus.");
      await loadMenus();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal menghapus menu.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-bold text-stone-900">Tambah menu</h2>
        <form className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" onSubmit={handleAddMenu}>
          <label className="text-sm font-medium text-stone-700">
            Nama menu
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>
          <label className="text-sm font-medium text-stone-700">
            Kategori
            <select
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              value={newCategory}
              onChange={(event) => setNewCategory(event.target.value)}
            >
              <option>Kopi</option>
              <option>Non-Kopi</option>
              <option>Makanan</option>
            </select>
          </label>
          <label className="text-sm font-medium text-stone-700">
            Harga (Rp)
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
              type="number"
              min="1"
              step="1"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              required
            />
          </label>
          <button
            className="self-end rounded-lg bg-amber-800 px-4 py-2 font-semibold text-white hover:bg-amber-900 disabled:opacity-60"
            disabled={saving}
            type="submit"
          >
            {saving ? "Menyimpan..." : "Tambah menu"}
          </button>
        </form>
      </section>

      <section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-stone-900">Daftar menu</h2>
            <p className="mt-1 text-sm text-stone-600">
              Cari dan filter menu, lalu ubah harga atau hapus menu.
            </p>
          </div>
          <Link
            className="w-fit rounded-lg border border-amber-800 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-50"
            href="/inspirasi"
          >
            Lihat inspirasi resep
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_12rem]">
          <label className="text-sm font-medium text-stone-700">
            Cari nama menu
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              value={search}
              onChange={(event) => {
                setLoading(true);
                setError("");
                setSearch(event.target.value);
              }}
              placeholder="Contoh: latte"
            />
          </label>
          <label className="text-sm font-medium text-stone-700">
            Kategori
            <select
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              value={category}
              onChange={(event) => {
                setLoading(true);
                setError("");
                setCategory(event.target.value);
              }}
            >
              <option>Semua</option>
              <option>Kopi</option>
              <option>Non-Kopi</option>
              <option>Makanan</option>
            </select>
          </label>
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800" role="status">
            {message}
          </p>
        )}
        {loading ? (
          <p className="mt-6 text-stone-600" role="status">Memuat daftar menu...</p>
        ) : menus.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-stone-300 p-8 text-center text-stone-600">
            Tidak ada menu yang cocok.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {menus.map((menu) => (
              <article
                className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
                key={menu.id}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                      {menu.kategori}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-stone-900">{menu.nama}</h3>
                  </div>
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
                    {menu.tersedia ? "Tersedia" : "Habis"}
                  </span>
                </div>
                <p className="mt-3 font-semibold text-stone-700">
                  Rp{menu.harga.toLocaleString("id-ID")}
                </p>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                  <form
                    className="flex items-end gap-2"
                    onSubmit={(event) => void handlePriceChange(event, menu.id)}
                  >
                    <label className="text-xs font-medium text-stone-600">
                      Harga baru
                      <input
                        className="mt-1 block w-32 rounded-lg border border-stone-300 px-2 py-1.5 text-sm"
                        type="number"
                        min="1"
                        step="1"
                        name="harga"
                        defaultValue={menu.harga}
                        required
                      />
                    </label>
                    <button
                      className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-semibold text-stone-700 hover:bg-stone-50"
                      type="submit"
                    >
                      Ubah harga
                    </button>
                  </form>
                  <button
                    className="rounded-lg px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                    onClick={() => void handleDelete(menu.id)}
                    type="button"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
