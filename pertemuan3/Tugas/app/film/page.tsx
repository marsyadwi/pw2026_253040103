
import { daftarFilm } from '../../data/film';
import FilterFilm from '../../components/FilterFilm';

export default function KatalogFilmPage() {
  return (
    <div>
      <h1 className="text-3xl font-black text-[#58354b]">
        Katalog Film
      </h1>
      <p className="mt-2 text-sm text-[#806777]">
        Pilih kategori untuk menyaring film, lalu buka detail untuk melihat sinopsis.
      </p>

      <FilterFilm daftarFilm={daftarFilm} />
    </div>
  );
}
