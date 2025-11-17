// /app/expenses/page.tsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// Interface tetap sama
interface ExpenseItem {
  id: string;
  deskripsi: string;
  jumlah: number;
  kategori: string;
}

// Helper formatRupiah tetap sama
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [deskripsi, setDeskripsi] = useState("");
  const [jumlah, setJumlah] = useState(0);
  const [kategori, setKategori] = useState("Makanan");
  const [isLoading, setIsLoading] = useState(true);

  // Fungsi untuk memuat data dari API
  const loadExpenses = async () => {
    setIsLoading(true);
    const res = await fetch("/api/expenses"); // Fetch ke API route
    const data = await res.json();
    setExpenses(data);
    setIsLoading(false);
  };

  // [DIUBAH] Load data dari DB (via API) saat komponen dimuat
  useEffect(() => {
    loadExpenses();
  }, []);

  // =============================================================
  // [Soal 4a] [PERBAIKAN BUG] Fungsi 'Create' yang lebih efisien
  // =============================================================
  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deskripsi || jumlah <= 0) return;

    const newItem = { deskripsi, jumlah, kategori };

    // Kirim data ke API route POST dan simpan responsnya
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    });

    // Cek apakah API call berhasil
    if (res.ok) {
      const newExpense: ExpenseItem = await res.json(); // Ambil item baru yg sudah dibuat (lengkap dgn ID)

      // [FIX] Update state secara lokal. TIDAK memanggil loadExpenses() lagi.
      setExpenses([newExpense, ...expenses]); // Tambahkan item baru ke atas list

      // Reset form
      setDeskripsi("");
      setJumlah(0);
      setKategori("Makanan");
    } else {
      // Jika gagal, beri tahu user
      alert("Gagal menambahkan data. Coba lagi.");
    }
  };

  // =============================================================
  // [Soal 4b] [PERBAIKAN BUG] Fungsi 'Delete' yang lebih aman
  // =============================================================
  const handleDeleteExpense = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus pengeluaran ini?")) {
      // Kirim request DELETE ke API route dan simpan responsnya
      const res = await fetch(`/api/expenses/${id}`, {
        method: "DELETE",
      });

      // Cek apakah API call berhasil
      if (res.ok) {
        // [FIX] Hanya update state jika di database sudah benar-benar terhapus
        setExpenses(expenses.filter((expense) => expense.id !== id));
      } else {
        // Jika gagal, beri tahu user
        alert("Gagal menghapus data. Coba lagi.");
      }
    }
  };

  // Hitung total (tidak berubah)
  const totalPengeluaran = expenses.reduce(
    (total, item) => total + item.jumlah,
    0
  );

  // --- JSX (Tampilan) ---
  // (Seluruh JSX di bawah ini sama persis, tidak ada perubahan)
  return (
    <div className="container mt-4">
      <div className="row g-4">
        {/* === KOLOM FORM === */}
        <div className="col-lg-4">
          <h3>
            <i className="bi bi-plus-circle me-2"></i>Tambah Pengeluaran
          </h3>
          <div className="card shadow-sm">
            <div className="card-body">
              <form onSubmit={handleAddExpense}>
                <div className="mb-3">
                  <label htmlFor="deskripsi" className="form-label fw-bold">
                    Deskripsi
                  </label>
                  <input
                    type="text"
                    id="deskripsi"
                    className="form-control"
                    value={deskripsi}
                    onChange={(e) => setDeskripsi(e.target.value)}
                    placeholder="Misal: Kopi susu"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="jumlah" className="form-label fw-bold">
                    Jumlah (Rp)
                  </label>
                  <input
                    type="number"
                    id="jumlah"
                    className="form-control"
                    value={jumlah || ""}
                    onChange={(e) => setJumlah(Number(e.target.value))}
                    placeholder="Misal: 25000"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="kategori" className="form-label fw-bold">
                    Kategori
                  </label>
                  <select
                    id="kategori"
                    className="form-select"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                  >
                    <option value="Makanan">Makanan</option>
                    <option value="Transportasi">Transportasi</option>
                    <option value="Hiburan">Hiburan</option>
                    <option value="Tagihan">Tagihan</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  <i className="bi bi-plus-lg me-2"></i> Tambah
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* === KOLOM LIST === */}
        <div className="col-lg-8">
          <h3>
            <i className="bi bi-wallet2 me-2"></i>Daftar Pengeluaran
          </h3>

          <div className="card bg-light shadow-sm mb-3">
            <div className="card-body text-center">
              <h5 className="card-title">Total Pengeluaran</h5>
              <p className="display-6 fw-bold mb-0">
                {formatRupiah(totalPengeluaran)}
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="alert alert-info">Memuat data dari database...</div>
          ) : expenses.length === 0 ? (
            <div className="alert alert-info">Belum ada pengeluaran.</div>
          ) : (
            <div className="list-group shadow-sm">
              {expenses.map((item) => (
                <div
                  key={item.id}
                  className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                >
                  <div>
                    <h5 className="mb-1">{item.deskripsi}</h5>
                    <span className="badge bg-secondary">{item.kategori}</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="fs-5 fw-bold me-3 text-danger">
                      {formatRupiah(item.jumlah)}
                    </span>

                    <Link
                      href={`/expenses/edit/${item.id}`}
                      className="btn btn-outline-warning btn-sm me-2"
                      title="Edit"
                    >
                      <i className="bi bi-pencil-square"></i>
                    </Link>

                    <button
                      onClick={() => handleDeleteExpense(item.id)}
                      className="btn btn-outline-danger btn-sm"
                      title="Hapus"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
  