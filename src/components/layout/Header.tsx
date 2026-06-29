'use client';

import Link             from 'next/link';
import { useCartStore } from '@/store/cart.store';
import { useAuth }      from '@/hooks/useAuth';
import { useEffect, useState } from 'react';

export default function Header() {
  const totalItems                    = useCartStore((s) => s.totalItems);
  const { user, profile, logout }     = useAuth();
  const [mounted, setMounted]         = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">

        <Link href="/" className="navbar-brand fw-bold fs-4 text-primary">
          TechFusion
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link href="/products" className="nav-link">Productos</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">

            {/* Favoritos */}
            <Link href="/wishlist" className="btn btn-outline-secondary btn-sm">
              🤍
            </Link>

            {/* Carrito */}
            <Link
              href="/cart"
              className="btn btn-outline-primary btn-sm position-relative"
            >
              🛒
              {mounted && totalItems() > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {totalItems()}
                </span>
              )}
            </Link>

            {/* Usuario autenticado */}
            {mounted && user ? (
              <div className="dropdown">
                <button
                  className="btn btn-outline-secondary btn-sm dropdown-toggle d-flex align-items-center gap-2"
                  data-bs-toggle="dropdown"
                >
                  {profile?.photoURL ? (
                    <img
                      src={profile.photoURL}
                      alt={profile.name}
                      className="rounded-circle"
                      style={{ width: '24px', height: '24px', objectFit: 'cover' }}
                    />
                  ) : (
                    <span
                      className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold"
                      style={{ width: '24px', height: '24px', fontSize: '12px' }}
                    >
                      {profile?.name?.charAt(0).toUpperCase() ?? user.email?.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="d-none d-md-inline small fw-semibold">
                    {profile?.name?.split(' ')[0] ?? 'Mi cuenta'}
                  </span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                  <li>
                    <Link href="/account" className="dropdown-item small">
                      👤 Mi cuenta
                    </Link>
                  </li>
                  <li>
                    <Link href="/account/orders" className="dropdown-item small">
                      📦 Mis pedidos
                    </Link>
                  </li>
                  <li>
                    <Link href="/wishlist" className="dropdown-item small">
                      🤍 Favoritos
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button
                      onClick={logout}
                      className="dropdown-item small text-danger"
                    >
                      Cerrar sesión
                    </button>
                  </li>
                </ul>
              </div>
            ) : mounted ? (
              <div className="d-flex gap-2">
                <Link href="/login" className="btn btn-outline-primary btn-sm">
                  Ingresar
                </Link>
                <Link href="/register" className="btn btn-primary btn-sm">
                  Registrarse
                </Link>
              </div>
            ) : null}

          </div>
        </div>
      </div>
    </header>
  );
}