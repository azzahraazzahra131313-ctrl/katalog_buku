"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HalamanKategori() {
  const [daftarBuku, setDaftarBuku] = useState([]);

  useEffect(() => {
    fetch("/api/buku", { cache: "no-store" })
      .then((res) => res.json())
      .then((hasil) => {
        if (Array.isArray(hasil.data)) {
          setDaftarBuku(hasil.data);
        }
      });
  }, []);

  const ringkasanKategori = daftarBuku.reduce((acc, buku) => {
    const nama = buku.kategori || "Lainnya";
    acc[nama] = (acc[nama] || 0) + 1;
    return acc;
  }, {});

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", color: "#1e293b", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <header
        style={{
          backgroundColor: "#1d3557",
          color: "#ffffff",
          padding: "14px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link href="/buku" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "700", fontSize: "17px" }}>
          Katalog Buku
        </Link>
        <nav style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
          <Link href="/buku" style={{ color: "#e2e8f0", textDecoration: "none" }}>
            Buku
          </Link>
          <Link href="/kategori" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "600" }}>
            Kategori
          </Link>
        </nav>
      </header>

      <main style={{ maxWidth: "1020px", margin: "0 auto", padding: "36px 24px" }}>
        <h1 style={{ margin: "0 0 18px 0", fontSize: "28px", fontWeight: "700", color: "#0f172a" }}>
          Kategori Buku
        </h1>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ backgroundColor: "#e9eef3", color: "#1e293b", textAlign: "left" }}>
              <th style={{ padding: "12px 14px" }}>Kategori</th>
              <th style={{ padding: "12px 14px" }}>Jumlah Buku</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(ringkasanKategori).map(([nama, jumlah]) => (
              <tr key={nama} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px 14px" }}>{nama}</td>
                <td style={{ padding: "12px 14px" }}>{jumlah}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
} 