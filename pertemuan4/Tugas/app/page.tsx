import CatalogClient from "@/components/CatalogClient";
import { getBeautyInspiration } from "@/lib/public-beauty";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products, error } = await getBeautyInspiration();

  return (
    <main id="beranda">
      <div className="announcement">
        <span aria-hidden="true">✦</span> YOUR DAILY DOSE OF SELF-LOVE
        <span className="announcement-divider">·</span>
        GRATIS ONGKIR UNTUK PESANAN PERTAMAMU
        <span aria-hidden="true">✦</span>
      </div>

      <nav className="navigation page-shell" aria-label="Navigasi utama">
        <a className="brand" href="#beranda" aria-label="BeautyCare, beranda">
          <span className="brand-mark" aria-hidden="true">b.</span>
          <span>beautycare<span className="brand-dot">.</span></span>
        </a>
        <div className="nav-links">
          <a href="#beranda">Beranda</a>
          <a href="#koleksi">Koleksi</a>
          <a href="#ritual">Beauty picks</a>
        </div>
        <a className="nav-cta" href="#koleksi">
          Temukan ritual <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero page-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow"><span aria-hidden="true">✳</span> SKINCARE, BUT MAKE IT YOU</span>
          <h1 id="hero-title">Kulit sehat,<br />versi <em>terbaikmu.</em></h1>
          <p>
            Nggak harus punya banyak step untuk merasa istimewa. Temukan
            essentials yang bikin kulit dan harimu terasa lebih baik.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#koleksi">
              Explore the collection <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#ritual">Kenali ritual kami <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true"><span>✿</span><span>♡</span><span>✦</span></div>
            <p><strong>10.000+</strong><br />teman kulit happy</p>
            <span className="proof-star" aria-hidden="true">★★★★★</span>
            <span className="proof-rating">4.9/5</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" role="img" aria-label="Skincare dan bunga dalam nuansa hangat">
            <div className="hero-photo-shade" />
          </div>
          <div className="hero-sticker"><span>your skin</span><strong>your rules</strong><span aria-hidden="true">♡</span></div>
          <div className="hero-caption"><span>01 / 03</span><span>THE EVERYDAY GLOW EDIT</span></div>
          <span className="hero-sparkle sparkle-one" aria-hidden="true">✳</span>
          <span className="hero-sparkle sparkle-two" aria-hidden="true">✦</span>
        </div>
      </section>

      <div className="trust-strip">
        <span><b>✳</b> KIND TO YOUR SKIN</span>
        <span><b>✿</b> MADE WITH CARE</span>
        <span><b>♡</b> YOUR ROUTINE, YOUR WAY</span>
        <span><b>✳</b> GOOD SKIN DAYS AHEAD</span>
      </div>

      <section className="catalog-section page-shell" id="koleksi">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span aria-hidden="true">✳</span> A LITTLE SOMETHING FOR YOUR SKIN</span>
            <h2>Temukan <em>skin bestie</em>-mu.</h2>
            <p>Formula yang thoughtful, teman baik untuk rutinitas setiap hari.</p>
          </div>
          <span className="heading-note">MADE FOR YOUR MOMENTS <span aria-hidden="true">↘</span></span>
        </div>
        <CatalogClient />
      </section>

      <section className="inspiration-section" id="ritual">
        <div className="inspiration-inner page-shell">
          <div>
            <span className="eyebrow"><span aria-hidden="true">✳</span> A LITTLE INSPIRATION</span>
            <h2>Beauty notes,<br /><em>from around the world.</em></h2>
            <p className="inspiration-description">
              Lagi cari inspirasi buat me-time? Jelajahi pilihan beauty dari
              DummyJSON — sumber data publik gratis untuk katalog ini.
              <a href="https://dummyjson.com/docs/products" rel="noreferrer" target="_blank">
                {" "}Buka referensi API ↗
              </a>
            </p>
          </div>
          {error ? (
            <p className="public-api-error" role="alert">
              {error} Koleksi skincare BeautyCare tetap bisa kamu jelajahi di atas.
            </p>
          ) : (
            <div className="inspiration-grid">
              {products.map((product, index) => (
                <article className="inspiration-card" key={product.id}>
                  <div
                    className={`inspiration-image inspiration-image-${index + 1}`}
                    role="img"
                    aria-label={`Foto ${product.title}`}
                    style={{ backgroundImage: `url("${product.image}")` }}
                  >
                    <span>BEAUTY NOTE 0{index + 1}</span>
                  </div>
                  <div className="inspiration-card-copy">
                    <span>{product.category}</span>
                    <h3>{product.title}</h3>
                    <p>{product.brand || "Beauty discovery"} · {product.rating.toFixed(1)} ★</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
        <p className="api-credit">PUBLIC DATA BY DUMMYJSON · Server Component + Fetch API</p>
      </section>
    </main>
  );
}
