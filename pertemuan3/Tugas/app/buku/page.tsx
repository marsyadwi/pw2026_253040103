
import { daftarBuku } from '../../data/buku';
import FilterBuku from '../../components/FilterBuku';

export default function KatalogBukuPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#58354b]">
        Katalog Film
      </h1>
      <p className="mt-2 text-sm text-[#806777]">
        Pilih kategori untuk menyaring film, lalu buka detail untuk membaca sinopsis.
      </p>

      <FilterBuku daftarBuku={daftarBuku} />
    </div>
  );
}
