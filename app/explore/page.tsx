"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface AdviceSlip {
  slip: {
    id: number;
    advice: string;
  };
}

export default function ExplorePage() {
  const [advice, setAdvice] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAdvice = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("https://api.adviceslip.com/advice");

      if (!res.ok) {
        throw new Error("Gagal mengambil data dari API");
      }

      const data: AdviceSlip = await res.json();

      if (data && data.slip) {
        setAdvice(data.slip.advice);
      } else {
        throw new Error("Format data API tidak sesuai");
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Terjadi kesalahan yang tidak diketahui");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>
              <i className="bi bi-lightbulb me-2"></i>Nasihat Harian
            </h3>
            <Link href="/expenses" className="btn btn-outline-primary">
              <i className="bi bi-arrow-left me-2"></i>Kembali ke Expenses
            </Link>
          </div>

          <div className="card shadow-sm" style={{ minHeight: "250px" }}>
            <div className="card-body d-flex flex-column justify-content-center align-items-center text-center p-4">
              {isLoading ? (
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Memuat...</span>
                </div>
              ) : error ? (
                <div className="alert alert-danger w-100">{error}</div>
              ) : (
                <blockquote className="blockquote mb-0">
                  <p className="fs-4 fst-italic">"{advice}"</p>
                </blockquote>
              )}
            </div>
            <div className="card-footer text-center">
              <button
                className="btn btn-primary"
                onClick={fetchAdvice}
                disabled={isLoading}
              >
                <i className="bi bi-arrow-repeat me-2"></i>
                Minta Nasihat Baru
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
