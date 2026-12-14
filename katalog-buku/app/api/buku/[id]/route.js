import { NextResponse } from "next/server";
import {
  ambilSemuaBuku,
  cariBukuById,
  simpanSemuaBuku,
} from "@/app/data/buku";

export async function GET(request, context) {
  const { id } = await context.params;
  const buku = cariBukuById(id);

  if (!buku) {
    return NextResponse.json(
      { error: "Buku tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: buku });
}

export async function PUT(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const judul = String(body.judul || "").trim();
    const penulis = String(body.penulis || "").trim();
    const kategori = String(body.kategori || "Novel").trim();

    if (!judul || !penulis) {
      return NextResponse.json(
        { error: "Judul dan penulis wajib diisi." },
        { status: 400 }
      );
    }

    const daftar = ambilSemuaBuku();
    const index = daftar.findIndex((item) => String(item.id) === String(id));
    if (index === -1) {
      return NextResponse.json(
        { error: "Buku tidak ditemukan." },
        { status: 404 }
      );
    }

    const bukuDiperbarui = {
      ...daftar[index],
      judul,
      penulis,
      tahun:
        body.tahun !== undefined
          ? Number(body.tahun) || daftar[index].tahun
          : daftar[index].tahun,
      harga:
        body.harga !== undefined
          ? Number(body.harga) || 0
          : daftar[index].harga,
      stok:
        body.stok !== undefined ? Number(body.stok) || 0 : daftar[index].stok,
      kategori,
      deskripsi:
        body.deskripsi !== undefined
          ? String(body.deskripsi).trim()
          : daftar[index].deskripsi,
    };

    daftar[index] = bukuDiperbarui;
    simpanSemuaBuku(daftar);

    return NextResponse.json({
      message: "Buku berhasil diperbarui.",
      data: bukuDiperbarui,
    });
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }
}

export async function DELETE(request, context) {
  const { id } = await context.params;
  const daftar = ambilSemuaBuku();
  const tersisa = daftar.filter((item) => String(item.id) !== String(id));

  if (tersisa.length === daftar.length) {
    return NextResponse.json(
      { error: "Buku tidak ditemukan." },
      { status: 404 }
    );
  }

  simpanSemuaBuku(tersisa);
  return NextResponse.json({ message: "Buku berhasil dihapus." });
} 