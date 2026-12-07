export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  badge?: string;
};

type ProductInput = Pick<Product, "name" | "category" | "price"> &
  Partial<Pick<Product, "description">>;

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Dewy Cloud Cleanser",
    category: "Pembersih",
    price: 89000,
    description: "Pembersih lembut yang menjaga skin barrier tetap nyaman.",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",
    rating: 4.9,
    badge: "BEST SELLER",
  },
  {
    id: 2,
    name: "Petal Dew Hydrating Toner",
    category: "Toner",
    price: 119000,
    description: "Lapisan hidrasi ringan dengan sensasi menenangkan.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    rating: 4.8,
    badge: "SKIN FAVORITE",
  },
  {
    id: 3,
    name: "Glow Theory Vitamin C",
    category: "Serum",
    price: 149000,
    description: "Serum harian untuk tampilan kulit yang segar dan bercahaya.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    rating: 4.9,
    badge: "GLOW GETTER",
  },
  {
    id: 4,
    name: "Cloud Nine Barrier Cream",
    category: "Pelembap",
    price: 135000,
    description: "Krim pelembap untuk ritual malam yang lebih cozy.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Sun Day Everyday SPF 50",
    category: "Sunscreen",
    price: 99000,
    description: "Proteksi nyaman untuk menemani hari-hari di luar.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    rating: 4.8,
    badge: "DAILY ESSENTIAL",
  },
  {
    id: 6,
    name: "Soft Reset Cleansing Balm",
    category: "Pembersih",
    price: 109000,
    description: "Balm lembut untuk mengawali ritual double cleansing.",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
    rating: 4.8,
  },
];

type ProductStore = {
  products: Product[];
  nextId: number;
};

const globalStore = globalThis as typeof globalThis & {
  beautyCareStore?: ProductStore;
};

const store =
  globalStore.beautyCareStore ??
  (globalStore.beautyCareStore = {
    products: initialProducts.map((product) => ({ ...product })),
    nextId: initialProducts.length + 1,
  });

export function listProducts() {
  return store.products;
}

export function findProduct(id: number) {
  return store.products.find((product) => product.id === id);
}

export function addProduct(input: ProductInput) {
  const product: Product = {
    id: store.nextId++,
    name: input.name,
    category: input.category,
    price: input.price,
    description: input.description ?? "Tambahan baru untuk ritual skincare-mu.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    rating: 5,
    badge: "JUST ADDED",
  };
  store.products.unshift(product);
  return product;
}

export function updateProduct(id: number, input: Partial<ProductInput>) {
  const product = findProduct(id);
  if (!product) return undefined;
  Object.assign(product, input);
  return product;
}

export function removeProduct(id: number) {
  const index = store.products.findIndex((product) => product.id === id);
  if (index === -1) return false;
  store.products.splice(index, 1);
  return true;
}

export const productCategories = ["Pembersih", "Toner", "Serum", "Pelembap", "Sunscreen"];
