// /app/expenses/edit/[id]/page.tsx
"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Kita butuh interface ini lagi di sini
interface ExpenseItem {
  id: string;
  deskripsi: string;
  jumlah: number;
  kategori: string;
}

export default function EditExpensePage() {
  // State untuk form
  const [deskripsi, setDeskripsi] = useState("");
  const [jumlah, setJumlah] = useState(0);
  const [kategori, setKategori] = useState("Makanan");
  const [isLoading, setIsLoading] = useState(true);

  const params = useParams(); // Hook untuk mengambil [id] dari URL
  const router = useRouter(); // Hook untuk redirect
  const { id } = params; // Ambil ID dari URL

  // 1. Load data expense yang mau di-edit
  useEffect(() => {
    if (id) {
      // Panggil API GET (by id) yang kita buat
      fetch(`/api/expenses/${id}`)
        .then((res) => res.json())
        .then((data: ExpenseItem) => {
          // Isi form dengan data dari database
          setDeskripsi(data.deskripsi);
          setJumlah(data.jumlah);
          setKategori(data.kategori);
          setIsLoading(false);
        });
    }
  }, [id]); // Efek ini jalan setiap kali 'id' berubah

  // 2. Fungsi untuk simpan perubahan (PUT)
  const handleUpdateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deskripsi || jumlah <= 0) return;

    // Kirim request PUT ke API route
    await fetch(`/api/expenses/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deskripsi, jumlah, kategori }),
    });

    // Setelah selesai, kembali ke halaman list
    router.push("/expenses");
  };

  // Tampilkan loading jika data belum siap
  if (isLoading) {
    return (
      <div className="container mt-4">
        <p>Memuat data expense...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <h3>
            <i className="bi bi-pencil-square me-2"></i>Edit Pengeluaran
          </h3>

          {/* Form ini sama seperti form 'create', tapi diisi data */}
          <div className="card shadow-sm">
            <div className="card-body">
              <form onSubmit={handleUpdateExpense}>
                <div className="mb-3">
                  <label htmlFor="deskripsi" className="form-label fw-bold">
                    Deskripsi
                  </label>
                  <input
                    type="text"
                    id="deskripsi"
                    className="form-control"
                    value={deskripsi} // Tampilkan data yg di-load
                    onChange={(e) => setDeskripsi(e.target.value)}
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
                    value={jumlah || ""} // Tampilkan data yg di-load
                    onChange={(e) => setJumlah(Number(e.target.value))}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="kategori" className="form-label fw-bold">
                    Kategori
                  </label>
                  <select
                    id="kategori"
                    className="form-select"
                    value={kategori} // Tampilkan data yg di-load
                    onChange={(e) => setKategori(e.target.value)}
                  >
                    <option value="Makanan">Makanan</option>
                    <option value="Transportasi">Transportasi</option>
                    <option value="Hiburan">Hiburan</option>
                    <option value="Tagihan">Tagihan</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-success w-100">
                  <i className="bi bi-check-circle me-2"></i>
                  Simpan Perubahan
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
