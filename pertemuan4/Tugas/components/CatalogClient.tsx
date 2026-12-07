"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "@/lib/products";
import { productCategories } from "@/lib/products";

type ProductResponse = { total: number; data: Product[] };
type ApiResponse = { message?: string; data?: Product };
type FormValues = { name: string; category: string; price: string; description: string };

const emptyForm: FormValues = {
  name: "",
  category: "Pembersih",
  price: "",
  description: "",
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

async function parseResponse<T>(response: Response): Promise<T> {
  const result = (await response.json()) as T & ApiResponse;
  if (!response.ok) throw new Error(result.message ?? "Permintaan gagal diproses.");
  return result;
}

async function readProductList(search: string, category: string, signal?: AbortSignal) {
  const query = new URLSearchParams();
  if (search.trim()) query.set("q", search.trim());
  if (category !== "Semua") query.set("kategori", category);

  const response = await fetch(`/api/products?${query}`, { signal });
  const result = await parseResponse<ProductResponse>(response);
  if (!Array.isArray(result.data)) throw new Error("Format daftar produk tidak valid.");
  return result.data;
}

export default function CatalogClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);

  useEffect(() => {
    const controller = new AbortController();
    void readProductList(search, category, controller.signal)
      .then((data) => {
        setProducts(data);
        setError("");
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Katalog belum bisa dimuat.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [category, search]);

  async function refreshProducts() {
    try {
      setProducts(await readProductList(search, category));
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Katalog belum bisa dimuat.");
      throw cause;
    }
  }

  function startCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
    setNotice("");
  }

  function startEdit(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      description: product.description,
    });
    setFormOpen(true);
    setNotice("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const payload = {
      name: form.name,
      category: form.category,
      price: Number(form.price),
      description: form.description,
    };

    try {
      const response = await fetch(
        editingId === null ? "/api/products" : `/api/products/${editingId}`,
        {
          method: editingId === null ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result = await parseResponse<ApiResponse>(response);
      setNotice(result.message ?? "Produk berhasil disimpan.");
      setFormOpen(false);
      await refreshProducts();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Produk belum berhasil disimpan.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Hapus ${product.name} dari katalog?`)) return;
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      const result = await parseResponse<ApiResponse>(response);
      setNotice(result.message ?? "Produk berhasil dihapus.");
      await refreshProducts();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Produk belum berhasil dihapus.");
    }
  }

  return (
    <>
      <div className="catalog-tools">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <span className="visually-hidden">Cari produk</span>
          <input
            type="search"
            placeholder="Cari produk favoritmu..."
            value={search}
            onChange={(event) => {
              setLoading(true);
              setSearch(event.target.value);
            }}
          />
          <kbd>⌘ K</kbd>
        </label>
        <button className="button button-outline" onClick={startCreate} type="button">
          <span aria-hidden="true">＋</span> Tambah produk
        </button>
      </div>

      <div className="catalog-filters" aria-label="Filter kategori produk">
        <span className="filter-label">FILTER BY</span>
        {["Semua", ...productCategories].map((item) => (
          <button
            aria-pressed={category === item}
            className={`filter-chip${category === item ? " is-active" : ""}`}
            key={item}
            onClick={() => {
              setLoading(true);
              setCategory(item);
            }}
            type="button"
          >
            {item}
          </button>
        ))}
        <span className="catalog-count">{products.length} lovely finds</span>
      </div>

      {error && <p className="status-message status-error" role="alert">{error}</p>}
      {notice && <p className="status-message status-success" role="status">{notice}</p>}

      {loading && products.length === 0 ? (
        <div className="empty-state" role="status">Sedang memilihkan yang terbaik untukmu...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <span className="empty-flower" aria-hidden="true">✿</span>
          <h3>Belum ketemu skin bestie-mu.</h3>
          <p>Coba kata kunci atau kategori lain, ya.</p>
        </div>
      ) : (
        <div className={`product-grid${loading ? " is-loading" : ""}`}>
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div
                className={`product-image product-image-${(index % 6) + 1}`}
                role="img"
                aria-label={`Foto ${product.name}`}
                style={{ backgroundImage: `url("${product.image}")` }}
              >
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <span className="product-category">{product.category}</span>
                <button
                  aria-label={`Ubah ${product.name}`}
                  className="quick-edit"
                  onClick={() => startEdit(product)}
                  title="Ubah detail produk"
                  type="button"
                >
                  ↗
                </button>
              </div>
              <div className="product-info">
                <div className="product-title-row">
                  <h3>{product.name}</h3>
                  <span className="product-rating">★ {product.rating.toFixed(1)}</span>
                </div>
                <p>{product.description}</p>
                <div className="product-bottom">
                  <strong>{formatPrice(product.price)}</strong>
                  <div className="product-actions">
                    <button onClick={() => startEdit(product)} type="button">Edit</button>
                    <button
                      className="delete-action"
                      onClick={() => void handleDelete(product)}
                      type="button"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {formOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setFormOpen(false);
        }}>
          <section aria-labelledby="product-form-title" aria-modal="true" className="product-modal" role="dialog">
            <button
              aria-label="Tutup form"
              className="modal-close"
              onClick={() => setFormOpen(false)}
              type="button"
            >
              ×
            </button>
            <span className="eyebrow"><span aria-hidden="true">✳</span> YOUR LITTLE SKINCARE EDIT</span>
            <h2 id="product-form-title">{editingId === null ? "Tambah skin bestie." : "Edit skin bestie."}</h2>
            <p className="modal-description">
              {editingId === null ? "Kenalan dengan produk baru untuk katalogmu." : "Perbarui detail pilihan skincare-mu."}
            </p>
            <form className="product-form" onSubmit={(event) => void handleSubmit(event)}>
              <label>
                Nama produk
                <input
                  maxLength={70}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Contoh: Soft Glow Serum"
                  required
                  value={form.name}
                />
              </label>
              <div className="form-row">
                <label>
                  Kategori
                  <select
                    onChange={(event) => setForm({ ...form, category: event.target.value })}
                    value={form.category}
                  >
                    {productCategories.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>
                  Harga (Rp)
                  <input
                    min="1"
                    onChange={(event) => setForm({ ...form, price: event.target.value })}
                    required
                    step="1"
                    type="number"
                    value={form.price}
                  />
                </label>
              </div>
              <label>
                Cerita singkat
                <textarea
                  maxLength={180}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  placeholder="Apa yang membuatnya spesial?"
                  rows={3}
                  value={form.description}
                />
              </label>
              <div className="form-footer">
                <span>Semua kulit berhak merasa spesial ♡</span>
                <button className="button button-dark" disabled={saving} type="submit">
                  {saving ? "Menyimpan..." : editingId === null ? "Simpan produk ↗" : "Simpan perubahan ↗"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
