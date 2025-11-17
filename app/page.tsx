import Link from "next/link";

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Quiz React - Praktikum</h1>
          <hr className="my-4" />
          <div className="d-flex align-items-center">
            <div>
              <p className="fs-5 mb-0">
                <strong>Nama:</strong> Andrew Reinhart Silalai
              </p>
              <p className="fs-5 mb-0">
                <strong>NIM:</strong> 535240104
              </p>
              <p className="fs-5 mb-0">
                <strong>Topik:</strong> Aplikasi "Pelacak Pengeluaran"
              </p>
            </div>
          </div>

          <Link href="/expenses" className="btn btn-primary btn-lg mt-4">
            <i className="bi bi-arrow-right-circle me-2"></i>
            Mulai Aplikasi
          </Link>
        </div>
      </div>
    </div>
  );
}
