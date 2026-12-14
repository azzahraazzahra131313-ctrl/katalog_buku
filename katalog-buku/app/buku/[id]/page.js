"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(angka) || 0);
}

export default function DetailBukuPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [buku, setBuku] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    let aktif = true;
    async function ambilDetail() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/buku/${id}`);
        const json = await res.json();
        if (!aktif) return;

        if (!res.ok) {
          setError(json.error || `Gagal memuat detail (status ${res.status}).`);
          setBuku(null);
          return;
        }

        const dataBuku = json.data ?? json.buku ?? json;
        if (!dataBuku || !dataBuku.judul) {
          setError("Data detail buku kosong atau tidak sesuai format.");
          setBuku(null);
          return;
        }

        setBuku(dataBuku);
      } catch (err) {
        if (aktif) {
          setError(err?.message || "Gagal memuat detail buku.");
          setBuku(null);
        }
      } finally {
        if (aktif) {
          setLoading(false);
        }
      }
    }

    ambilDetail();
    return () => {
      aktif = false;
    };
  }, [id]);

  async function handleHapus() {
    if (!id) return;
    const res = await fetch(`/api/buku/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/buku");
      router.refresh();
    }
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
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

      <main style={{ maxWidth: "760px", margin: "32px auto", padding: "0 20px" }}>
        <div style={{ marginBottom: "16px" }}>
          <Link
            href="/buku"
            style={{
              color: "#1d3557",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "14px",
            }}
          >
            ← Kembali ke Daftar Buku
          </Link>
        </div>

        {loading && (
          <div
            style={{
              backgroundColor: "#ffffff",
              color: "#0f172a",
              padding: "24px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            Memuat detail buku...
          </div>
        )}

        {!loading && error && (
          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "24px",
              borderRadius: "8px",
              border: "1px solid #fecaca",
              color: "#b91c1c",
            }}
          >
            <p style={{ margin: 0, fontWeight: 600 }}>{error}</p>
          </div>
        )}

        {!loading && buku && (
          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "28px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <div>
                <span
                  style={{
                    display: "inline-block",
                    backgroundColor: "#e2e8f0",
                    color: "#1e293b",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 600,
                    marginBottom: "8px",
                  }}
                >
                  {buku.kategori}
                </span>
                <h1
                  style={{
                    margin: 0,
                    fontSize: "26px",
                    color: "#0f172a",
                  }}
                >
                  {buku.judul}
                </h1>
              </div>

              <button
                type="button"
                onClick={handleHapus}
                style={{
                  backgroundColor: "#dc2626",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 14px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Hapus
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                gap: "12px",
                padding: "16px 0",
                borderTop: "1px solid #e2e8f0",
                borderBottom: "1px solid #e2e8f0",
                marginBottom: "20px",
                fontSize: "14px",
              }}
            >
              <div>
                <div style={{ color: "#64748b" }}>Penulis</div>
                <div style={{ fontWeight: 600, color: "#0f172a" }}>
                  {buku.penulis}
                </div>
              </div>
              <div>
                <div style={{ color: "#64748b" }}>Tahun Terbit</div>
                <div style={{ fontWeight: 600, color: "#0f172a" }}>
                  {buku.tahun}
                </div>
              </div>
              <div>
                <div style={{ color: "#64748b" }}>Harga</div>
                <div style={{ fontWeight: 600, color: "#0f172a" }}>
                  {formatRupiah(buku.harga)}
                </div>
              </div>
              <div>
                <div style={{ color: "#64748b" }}>Stok</div>
                <div style={{ fontWeight: 600, color: "#0f172a" }}>
                  {buku.stok}
                </div>
              </div>
            </div>

            <div>
              <h2
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "16px",
                  color: "#0f172a",
                }}
              >
                Deskripsi
              </h2>
              <p style={{ margin: 0, color: "#334155", lineHeight: 1.6 }}>
                {buku.deskripsi || "Belum ada deskripsi untuk buku ini."}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}