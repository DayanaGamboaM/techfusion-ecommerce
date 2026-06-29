'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface NavItem {
  href:  string;
  label: string;
  icon:  string;
}

const navItems: NavItem[] = [
  { href: '/admin/dashboard',  label: 'Dashboard',  icon: '📊' },
  { href: '/admin/products',   label: 'Productos',  icon: '📦' },
  { href: '/admin/categories', label: 'Categorías', icon: '🏷️' },
  { href: '/admin/brands',     label: 'Marcas',     icon: '⭐' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <aside
      className="bg-dark text-white d-flex flex-column"
      style={{ width: '260px', minHeight: '100vh' }}
    >
      {/* Logo */}
      <div className="p-4 border-bottom border-secondary">
        <h5 className="fw-bold text-primary mb-0">TechFusion</h5>
        <small className="text-secondary">Panel Admin</small>
      </div>

      {/* Usuario */}
      <div className="p-4 border-bottom border-secondary">
        <div className="d-flex align-items-center gap-2">
          <div
            className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white fw-bold"
            style={{ width: '36px', height: '36px', fontSize: '14px' }}
          >
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="mb-0 small fw-semibold">{user?.email}</p>
            <small className="text-secondary">Administrador</small>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <nav className="flex-grow-1 p-3">
        <ul className="list-unstyled m-0">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href} className="mb-1">
                <Link
                  href={item.href}
                  className={`d-flex align-items-center gap-3 px-3 py-2 rounded-2 text-decoration-none transition ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-secondary'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="small fw-semibold">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-3 border-top border-secondary">
        <button
          onClick={logout}
          className="btn btn-outline-danger btn-sm w-100"
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}