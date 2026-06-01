import Link from 'next/link';

export default function Header() {
  return (
    <header className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">

        {/* Logo */}
        <Link href="/" className="navbar-brand fw-bold fs-4 text-primary">
          TechFusion
        </Link>

        {/* Botón mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Nav */}
        <div className="collapse navbar-collapse" id="navbarMain">

          {/* Categorías */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link href="/products" className="nav-link">
                Productos
              </Link>
            </li>
          </ul>

          {/* Acciones */}
          <div className="d-flex align-items-center gap-3">

            {/* Búsqueda */}
            <button className="btn btn-outline-secondary btn-sm">
              🔍 Buscar
            </button>

            {/* Favoritos */}
            <Link href="/wishlist" className="btn btn-outline-secondary btn-sm">
              🤍 Favoritos
            </Link>

            {/* Carrito */}
            <Link href="/cart" className="btn btn-outline-primary btn-sm position-relative">
              🛒 Carrito
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                0
              </span>
            </Link>

            {/* Login */}
            <Link href="/auth/login" className="btn btn-primary btn-sm">
              Ingresar
            </Link>

          </div>
        </div>
      </div>
    </header>
  );
}