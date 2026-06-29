'use client';

import { Category, Brand } from '@/types';

interface ProductFiltersProps {
  categories:         Category[];
  brands:             Brand[];
  selectedCategory:   string;
  selectedBrand:      string;
  selectedOrder:      string;
  onCategoryChange:   (value: string) => void;
  onBrandChange:      (value: string) => void;
  onOrderChange:      (value: string) => void;
  onClear:            () => void;
}

export default function ProductFilters({
  categories,
  brands,
  selectedCategory,
  selectedBrand,
  selectedOrder,
  onCategoryChange,
  onBrandChange,
  onOrderChange,
  onClear,
}: ProductFiltersProps) {
  const hasFilters = selectedCategory || selectedBrand || selectedOrder;

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h6 className="fw-bold mb-0">Filtros</h6>
          {hasFilters && (
            <button
              onClick={onClear}
              className="btn btn-link btn-sm text-danger p-0 text-decoration-none"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Categorías */}
        <div className="mb-4">
          <p className="fw-semibold small mb-2">Categoría</p>
          <div className="d-flex flex-column gap-1">
            <button
              onClick={() => onCategoryChange('')}
              className={`btn btn-sm text-start ${
                selectedCategory === ''
                  ? 'btn-primary'
                  : 'btn-outline-secondary'
              }`}
            >
              Todas
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`btn btn-sm text-start ${
                  selectedCategory === cat.id
                    ? 'btn-primary'
                    : 'btn-outline-secondary'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Marcas */}
        <div className="mb-4">
          <p className="fw-semibold small mb-2">Marca</p>
          <div className="d-flex flex-column gap-1">
            <button
              onClick={() => onBrandChange('')}
              className={`btn btn-sm text-start ${
                selectedBrand === ''
                  ? 'btn-primary'
                  : 'btn-outline-secondary'
              }`}
            >
              Todas
            </button>
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => onBrandChange(brand.id)}
                className={`btn btn-sm text-start ${
                  selectedBrand === brand.id
                    ? 'btn-primary'
                    : 'btn-outline-secondary'
                }`}
              >
                {brand.name}
              </button>
            ))}
          </div>
        </div>

        {/* Ordenar */}
        <div>
          <p className="fw-semibold small mb-2">Ordenar por</p>
          <select
            className="form-select form-select-sm"
            value={selectedOrder}
            onChange={(e) => onOrderChange(e.target.value)}
          >
            <option value="">Relevancia</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="name-asc">Nombre: A - Z</option>
            <option value="name-desc">Nombre: Z - A</option>
          </select>
        </div>

      </div>
    </div>
  );
}