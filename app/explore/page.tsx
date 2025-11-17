"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API_KEY = "d4dbbe1r01qovljoviggd4dbbe1r01qovljovih0";
const API_URL = `https://finnhub.io/api/v1/news?category=general&token=${API_KEY}`;

interface NewsItem {
  id: number;
  headline: string;
  summary: string;
  source: string;
  url: string;
  image: string;
  datetime: number;
}

export default function ExplorePage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(API_URL);

      if (!res.ok) {
        throw new Error(
          `Gagal mengambil data dari API (Status: ${res.status})`
        );
      }

      const data: NewsItem[] = await res.json();

      if (data && Array.isArray(data)) {
        setNews(data.slice(0, 7));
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
    fetchNews();
  }, []);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>
              <i className="bi bi-newspaper me-2"></i>Berita Keuangan
            </h3>
            <Link href="/expenses" className="btn btn-outline-primary">
              <i className="bi bi-arrow-left me-2"></i>Kembali ke Expenses
            </Link>
          </div>

          {isLoading ? (
            <div className="text-center p-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Memuat...</span>
              </div>
              <p className="mt-2">Memuat berita dari Finnhub...</p>
            </div>
          ) : error ? (
            <div className="alert alert-danger w-100">{error}</div>
          ) : (
            <div className="list-group shadow-sm">
              {news.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="list-group-item list-group-item-action"
                >
                  <div className="row g-3">
                    {item.image && (
                      <div className="col-md-3">
                        <img
                          src={item.image}
                          className="img-fluid rounded"
                          alt="News Image"
                        />
                      </div>
                    )}

                    <div className={item.image ? "col-md-9" : "col-12"}>
                      <h5 className="mb-1">{item.headline}</h5>
                      <p className="mb-1" style={{ fontSize: "0.9rem" }}>
                        {item.summary}
                      </p>
                      <small className="text-muted">
                        <strong>{item.source}</strong> -{" "}
                        {formatDate(item.datetime)}
                      </small>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
