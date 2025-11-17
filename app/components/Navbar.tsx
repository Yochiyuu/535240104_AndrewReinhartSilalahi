import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link href="/" className="navbar-brand">
          <i className="bi bi-piggy-bank-fill me-2"></i>
          Drew
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link href="/expenses" className="nav-link">
                <i className="bi bi-wallet2 me-1"></i>
                Expenses
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/explore" className="nav-link">
                <i className="bi bi-lightbulb me-1"></i>
                Inspirasi
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
