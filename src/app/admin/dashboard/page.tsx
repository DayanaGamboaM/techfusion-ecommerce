'use client';

import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useBrands } from '@/hooks/useBrands';

interface StatCardProps {
  icon:  string;
  label: string;
  value: number;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body d-flex align-items-center gap-3 p-4">
        <div
          className={`rounded-3 d-flex align-items-center justify-content-center bg-${color} bg-opacity-10`}
          style={{ width: '56px', height: '56px', fontSize: '1.5rem' }}
        >
          {icon}
        </div>
        <div>
          <p className="text-secondary small mb-0">{label}</p>
          <h3 className="fw-bold mb-0">{value}</h3>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { products }   = useProducts();
  const { categories } = useCategories();
  const { brands }     = useBrands();

  const stats = [
    { icon: '📦', label: 'Productos',  value: products.length,   color: 'primary' },
    { icon: '🏷️', label: 'Categorías', value: categories.length, color: 'success' },
    { icon: '⭐', label: 'Marcas',     value: brands.length,     color: 'warning' },
    { icon: '🛒', label: 'Órdenes',    value: 0,                 color: 'danger'  },
  ];

  return (
    <div className="p-4">

      {/* Header */}
      <div className="mb-4">
        <h4 className="fw-bold mb-0">Dashboard</h4>
        <p className="text-secondary small mb-0">
          Bienvenido al panel administrativo
        </p>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {stats.map((stat) => (
          <div key={stat.label} className="col-12 col-sm-6 col-xl-3">
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      {/* Productos recientes */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 pt-4 px-4">
          <h6 className="fw-bold mb-0">Productos recientes</h6>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th className="px-4 py-3 small fw-semibold">Producto</th>
                  <th className="py-3 small fw-semibold">Precio</th>
                  <th className="py-3 small fw-semibold">Stock</th>
                  <th className="py-3 small fw-semibold">Estado</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 5).map((product) => (
                  <tr key={product.id}>
                    <td className="px-4 py-3 small fw-semibold">
                      {product.name}
                    </td>
                    <td className="py-3 small">
                      ${product.price.toLocaleString()}
                    </td>
                    <td className="py-3 small">{product.stock}</td>
                    <td className="py-3">
                      <span
                        className={`badge ${
                          product.isActive ? 'bg-success' : 'bg-secondary'
                        }`}
                      >
                        {product.isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}