export type Menu = {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  tersedia: boolean;
};

export type NewMenu = Omit<Menu, "id" | "tersedia">;

const daftarMenu: Menu[] = [
  { id: 1, nama: "Kopi Susu Gula Aren", kategori: "Kopi", harga: 18000, tersedia: true },
  { id: 2, nama: "Americano", kategori: "Kopi", harga: 15000, tersedia: true },
  { id: 3, nama: "Matcha Latte", kategori: "Non-Kopi", harga: 22000, tersedia: true },
  { id: 4, nama: "Cokelat Hangat", kategori: "Non-Kopi", harga: 20000, tersedia: true },
  { id: 5, nama: "Roti Bakar", kategori: "Makanan", harga: 16000, tersedia: true },
  { id: 6, nama: "Kentang Goreng", kategori: "Makanan", harga: 17000, tersedia: true },
];

export function getSemuaMenu() {
  return daftarMenu.map((menu) => ({ ...menu }));
}

export function getMenuById(id: number) {
  const menu = daftarMenu.find((item) => item.id === id);
  return menu ? { ...menu } : undefined;
}

export function createMenu(menu: NewMenu) {
  const id = daftarMenu.reduce((terbesar, item) => Math.max(terbesar, item.id), 0) + 1;
  const menuBaru = { ...menu, id, tersedia: true };
  daftarMenu.push(menuBaru);
  return { ...menuBaru };
}

export function updateMenuPrice(id: number, harga: number) {
  const menu = daftarMenu.find((item) => item.id === id);
  if (!menu) return undefined;
  menu.harga = harga;
  return { ...menu };
}

export function deleteMenu(id: number) {
  const index = daftarMenu.findIndex((menu) => menu.id === id);
  if (index === -1) return false;
  daftarMenu.splice(index, 1);
  return true;
}
