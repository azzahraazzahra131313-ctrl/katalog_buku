import { NextResponse } from "next/server";
import { ambilSemuaBuku, simpanSemuaBuku } from "@/app/data/buku";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get("cari") || "").trim().toLowerCase();
  const kategori = (searchParams.get("kategori") || "").trim();

  const semua = ambilSemuaBuku();
  const hasil = semua.filter((buku) => {
    const cocokKategori =
      !kategori ||
      kategori === "Semua" ||
      String(buku.kategori).toLowerCase() === kategori.toLowerCase();
    const cocokCari =
      !cari || String(buku.judul).toLowerCase().includes(cari);
    return cocokKategori && cocokCari;
  });

  return NextResponse.json({
    data: hasil,
    total: hasil.length,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const judul = String(body.judul || "").trim();
    const penulis = String(body.penulis || "").trim();
    const tahun = Number(body.tahun) || new Date().getFullYear();
    const harga = Number(body.harga) || 0;
    const stok = Number(body.stok) || 0;
    const kategori = String(body.kategori || "Novel").trim();
    const deskripsi =
      String(body.deskripsi || "").trim() ||
      `Buku "${judul}" karya ${penulis} (${tahun}) kategori ${kategori}.`;

    if (!judul || !penulis) {
      return NextResponse.json(
        { error: "Judul dan penulis wajib diisi." },
        { status: 400 }
      );
    }

    const bukuBaru = {
      id: Date.now(),
      judul,
      penulis,
      tahun,
      harga,
      stok,
      kategori,
      deskripsi,
    };

    const daftarTerbaru = [...ambilSemuaBuku(), bukuBaru];
    simpanSemuaBuku(daftarTerbaru);

    return NextResponse.json(
      { message: "Buku berhasil ditambahkan.", data: bukuBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }
}
