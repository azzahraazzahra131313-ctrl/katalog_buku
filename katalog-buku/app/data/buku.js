export const BUKU_AWAL = [
  {
    id: 1,
    judul: "Belajar JavaScript Dasar",
    penulis: "Tim Java Computer",
    tahun: 2024,
    harga: 75500.5,
    stok: 0,
    kategori: "Pemrograman",
    deskripsi: "Panduan dasar mempelajari sintaks, logika, dan struktur JavaScript.",
  },
  {
    id: 2,
    judul: "Bumi Manusia",
    penulis: "Pramoedya Ananta Toer",
    tahun: 1980,
    harga: 120000,
    stok: 0,
    kategori: "Novel",
    deskripsi: "Novel sejarah tentang pergerakan dan kehidupan di masa kolonial.",
  },
  {
    id: 3,
    judul: "Clean Code",
    penulis: "Robert C. Martin",
    tahun: 2008,
    harga: 450000,
    stok: 0,
    kategori: "Pemrograman",
    deskripsi: "Prinsip menulis kode program yang rapi, mudah dibaca, dan terawat.",
  },
  {
    id: 4,
    judul: "Kosmos",
    penulis: "Carl Sagan",
    tahun: 1980,
    harga: 150000,
    stok: 0,
    kategori: "sains",
    deskripsi: "Penjelajahan ilmiah mengenai astronomi, alam semesta, dan sains.",
  },
  {
    id: 5,
    judul: "Laskar Pelangi",
    penulis: "Andrea Hirata",
    tahun: 2005,
    harga: 85000,
    stok: 0,
    kategori: "Novel",
    deskripsi: "Kisah perjuangan anak-anak Belitung mengejar mimpi dan pendidikan.",
  },
  {
    id: 6,
    judul: "Sapiens",
    penulis: "Yuval Noah Harari",
    tahun: 2011,
    harga: 135000,
    stok: 0,
    kategori: "sains",
    deskripsi: "Riwayat singkat perkembangan manusia dari masa purba hingga modern.",
  },
];

const globalForBuku = globalThis;

if (!globalForBuku.__katalogBukuStore) {
  globalForBuku.__katalogBukuStore = [...BUKU_AWAL];
}

export function ambilSemuaBuku() {
  return globalForBuku.__katalogBukuStore;
}

export function simpanSemuaBuku(bukuBaruList) {
  globalForBuku.__katalogBukuStore = bukuBaruList;
  return globalForBuku.__katalogBukuStore;
}

export function cariBukuById(id) {
  return globalForBuku.__katalogBukuStore.find(
    (item) => String(item.id) === String(id)
  );
} 