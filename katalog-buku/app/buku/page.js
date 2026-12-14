"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(angka) || 0);
}

export default function HalamanBuku() {
  const [buku, setBuku] = useState([]);
  const [cari, setCari] = useState("");
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [formEdit, setFormEdit] = useState({
    judul: "",
    penulis: "",
    tahun: "",
    harga: "",
    stok: "",
    kategori: "",
  });
  const [tampilFormTambah, setTampilFormTambah] = useState(false);
  const [formTambah, setFormTambah] = useState({
    judul: "",
    penulis: "",
    tahun: "2025",
    harga: "50000",
    stok: "10",
    kategori: "Novel",
    deskripsi: "",
  });

  async function muatBuku(query = "") {
    setLoading(true);
    try {
      const url = query.trim()
        ? `/api/buku?cari=${encodeURIComponent(query.trim())}`
        : "/api/buku";
      const res = await fetch(url);
      const json = await res.json();
      setBuku(Array.isArray(json.data) ? json.data : []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatBuku(cari);
  }, [cari]);

  async function tambahBuku(e) {
    e.preventDefault();
    const res = await fetch("/api/buku", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formTambah),
    });
    if (res.ok) {
      setFormTambah({
        judul: "",
        penulis: "",
        tahun: "2025",
        harga: "50000",
        stok: "10",
        kategori: "Novel",
        deskripsi: "",
      });
      setTampilFormTambah(false);
      muatBuku(cari);
    }
  }

  function mulaiEdit(item) {
    setEditId(item.id);
    setFormEdit({
      judul: item.judul,
      penulis: item.penulis,
      tahun: item.tahun,
      harga: item.harga,
      stok: item.stok,
      kategori: item.kategori,
    });
  }

  async function simpanEdit(id) {
    const res = await fetch(`/api/buku/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formEdit),
    });
    if (res.ok) {
      setEditId(null);
      muatBuku(cari);
    }
  }

  async function hapusBuku(id) {
    const res = await fetch(`/api/buku/${id}`, { method: "DELETE" });
    if (res.ok) {
      muatBuku(cari);
    }
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", color: "#0f172a" }}>
      <nav
        style={{
          backgroundColor: "#1d3557",
          color: "#ffffff",
          padding: "14px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          href="/"
          style={{
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "18px",
            textDecoration: "none",
          }}
        >
          Katalog Buku
        </Link>
        <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
          <Link href="/buku" style={{ color: "#ffffff", textDecoration: "none" }}>
            Buku
          </Link>
          <Link
            href="/kategori"
            style={{ color: "#ffffff", textDecoration: "none" }}
          >
            Kategori
          </Link>
        </div>
      </nav>

      <main style={{ maxWidth: "1080px", margin: "28px auto", padding: "0 20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "18px",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "28px", fontWeight: 700 }}>
            Daftar Buku
          </h1>
          <button
            type="button"
            onClick={() => setTampilFormTambah((p) => !p)}
            style={{
              backgroundColor: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              padding: "8px 14px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "14px",
            }}
          >
            + Tambah Buku
          </button>
        </div>

        {tampilFormTambah && (
          <form
            onSubmit={tambahBuku}
            style={{
              backgroundColor: "#f8fafc",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              marginBottom: "18px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: "10px",
            }}
          >
            <input
              placeholder="Judul"
              value={formTambah.judul}
              onChange={(e) => setFormTambah({ ...formTambah, judul: e.target.value })}
              required
            />
            <input
              placeholder="Penulis"
              value={formTambah.penulis}
              onChange={(e) => setFormTambah({ ...formTambah, penulis: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Tahun"
              value={formTambah.tahun}
              onChange={(e) => setFormTambah({ ...formTambah, tahun: e.target.value })}
            />
            <input
              type="number"
              placeholder="Harga"
              value={formTambah.harga}
              onChange={(e) => setFormTambah({ ...formTambah, harga: e.target.value })}
            />
            <input
              type="number"
              placeholder="Stok"
              value={formTambah.stok}
              onChange={(e) => setFormTambah({ ...formTambah, stok: e.target.value })}
            />
            <input
              placeholder="Kategori"
              value={formTambah.kategori}
              onChange={(e) => setFormTambah({ ...formTambah, kategori: e.target.value })}
              required
            />
            <button
              type="submit"
              style={{
                backgroundColor: "#16a3b4",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "8px 14px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Simpan
            </button>
          </form>
        )}

        <div style={{ marginBottom: "18px" }}>
          <input
            type="text"
            placeholder="Cari judul buku..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            style={{
              width: "100%",
              maxWidth: "360px",
              padding: "9px 12px",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
              fontSize: "14px",
              color: "#0f172a",
              backgroundColor: "#ffffff",
            }}
          />
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e2e8f0", textAlign: "left" }}>
                <th style={{ padding: "10px 8px" }}>Judul</th>
                <th style={{ padding: "10px 8px" }}>Penulis</th>
                <th style={{ padding: "10px 8px" }}>Tahun</th>
                <th style={{ padding: "10px 8px" }}>Harga</th>
                <th style={{ padding: "10px 8px" }}>Stok</th>
                <th style={{ padding: "10px 8px" }}>Kategori</th>
                <th style={{ padding: "10px 8px" }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {!loading && buku.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    style={{ padding: "16px", textAlign: "center", color: "#64748b" }}
                  >
                    Tidak ada data buku.
                  </td>
                </tr>
              )}
              {buku.map((item) => {
                const sedangEdit = editId === item.id;
                return (
                  <tr key={item.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 8px" }}>
                      {sedangEdit ? (
                        <input
                          value={formEdit.judul}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, judul: e.target.value })
                          }
                        />
                      ) : (
                        <Link
                          href={`/buku/${item.id}`}
                          style={{
                            color: "#1d49d8",
                            textDecoration: "underline",
                            fontWeight: 500,
                          }}
                        >
                          {item.judul}
                        </Link>
                      )}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      {sedangEdit ? (
                        <input
                          value={formEdit.penulis}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, penulis: e.target.value })
                          }
                        />
                      ) : (
                        item.penulis
                      )}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      {sedangEdit ? (
                        <input
                          type="number"
                          value={formEdit.tahun}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, tahun: e.target.value })
                          }
                        />
                      ) : (
                        item.tahun
                      )}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      {sedangEdit ? (
                        <input
                          type="number"
                          value={formEdit.harga}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, harga: e.target.value })
                          }
                        />
                      ) : (
                        formatRupiah(item.harga)
                      )}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      {sedangEdit ? (
                        <input
                          type="number"
                          value={formEdit.stok}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, stok: e.target.value })
                          }
                        />
                      ) : (
                        item.stok
                      )}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      {sedangEdit ? (
                        <input
                          value={formEdit.kategori}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, kategori: e.target.value })
                          }
                        />
                      ) : (
                        item.kategori
                      )}
                    </td>
                    <td style={{ padding: "12px 8px", display: "flex", gap: "6px" }}>
                      {sedangEdit ? (
                        <button
                          type="button"
                          onClick={() => simpanEdit(item.id)}
                          style={{
                            backgroundColor: "#16a3b4",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "4px",
                            padding: "4px 8px",
                            cursor: "pointer",
                            fontSize: "12px",
                          }}
                        >
                          Simpan
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => mulaiEdit(item)}
                          style={{
                            backgroundColor: "#e2e8f0",
                            color: "#1e293b",
                            border: "none",
                            borderRadius: "4px",
                            padding: "4px 8px",
                            cursor: "pointer",
                            fontSize: "12px",
                          }}
                        >
                          ubah
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => hapusBuku(item.id)}
                        style={{
                          backgroundColor: "#df292f",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "4px",
                          padding: "4px 8px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
