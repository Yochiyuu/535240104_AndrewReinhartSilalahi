import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 text-center">
          <div className="card shadow-lg border-0">
            <div
              className="card-body p-5"
              style={{
                background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
              }}
            >
              <i
                className="bi bi-exclamation-triangle-fill text-warning"
                style={{ fontSize: "5rem" }}
              ></i>
              <h1 className="display-4 fw-bold mt-3">404</h1>
              <h2 className="mb-4">Halaman Tidak Ditemukan</h2>
              <p className="lead text-muted mb-4">
                Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.
              </p>
              <Link href="/" className="btn btn-primary btn-lg">
                <i className="bi bi-house-door-fill me-2"></i>
                Kembali ke Halaman Utama
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
