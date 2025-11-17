"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ExpenseItem {
  id: string;
  deskripsi: string;
  jumlah: number;
  kategori: string;
}

const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

export default function ExpenseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [expense, setExpense] = useState<ExpenseItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const dataTersimpan = localStorage.getItem("my-expenses-list");
      if (dataTersimpan) {
        const expenses: ExpenseItem[] = JSON.parse(dataTersimpan);
        const itemDitemukan = expenses.find((item) => item.id === id);
        if (itemDitemukan) {
          setExpense(itemDitemukan);
        }
      }
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5">
        <p>Loading...</p>
      </div>
    );
  }

  if (!expense) {
    return (
      <div className="container mt-5">
        <p>Data pengeluaran tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <button
        onClick={() => router.back()}
        className="btn btn-outline-secondary mb-3"
      >
        <i className="bi bi-arrow-left me-2"></i>
        Kembali ke List
      </button>

      <div className="card shadow-sm">
        <div className="card-header bg-light">
          <h2 className="mb-0">Detail Pengeluaran</h2>
        </div>
        <div className="card-body p-4">
          <h4 className="card-title">{expense.deskripsi}</h4>

          <p className="card-text fs-3 fw-bold text-danger">
            {formatRupiah(expense.jumlah)}
          </p>

          <p className="card-text">
            <strong>Kategori:</strong>
            <span className="badge bg-secondary ms-2 fs-6">
              {expense.kategori}
            </span>
          </p>

          <p className="card-text text-muted">
            <strong>ID Transaksi:</strong> {expense.id}
          </p>
        </div>
      </div>
    </div>
  );
}
