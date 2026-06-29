'use client';

import { useState, useMemo } from 'react';
import { useProducts }    from '@/hooks/useProducts';
import { useCategories }  from '@/hooks/useCategories';
import { useBrands }      from '@/hooks/useBrands';
import ProductFilters     from '@/components/products/ProductFilters';
import ProductsGrid       from '@/components/products/ProductsGrid';

export default function ProductsPage() {
  const { products, loading }  = useProducts();
  const { categories }         = useCategories();
  const { brands }             = useBrands();

  const [search,           setSearch]           = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand,    setSelectedBrand]    = useState('');
  const [selectedOrder,    setSelectedOrder]    = useState('');
  const [showFilters,      setShowFilters]      = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    // Filtro por búsqueda
    if (search.trim()) {
      const term = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    // Filtro por categoría
    if (selectedCategory) {
      result = result.filter((p) => p.categoryId === selectedCategory);
    }

    // Filtro por marca
    if (selectedBrand) {
      result = result.filter((p) => p.brandId === selectedBrand);
    }

    // Ordenamiento
    switch (selectedOrder) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return result;
  }, [products, search, selectedCategory, selectedBrand, selectedOrder]);

  const handleClear = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSelectedOrder('');
  };

  return (
    <div className="container py-5">

      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Productos</h2>
        <p className="text-secondary small mb-0">
          {filtered.length} producto{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Buscador */}
      <div className="mb-4">
        <div className="input-group">
          <span className="input-group-text bg-white">🔍</span>
          <input
            type="text"
            className="form-control border-start-0"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="btn btn-outline-secondary"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Botón filtros mobile */}
      <div className="d-lg-none mb-3">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn btn-outline-primary btn-sm w-100"
        >
          {showFilters ? 'Ocultar filtros' : '⚙️ Mostrar filtros'}
        </button>
      </div>

      <div className="row g-4">

        {/* Sidebar filtros */}
        <div className={`col-12 col-lg-3 ${showFilters ? '' : 'd-none d-lg-block'}`}>
          <ProductFilters
            categories={categories}
            brands={brands}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            selectedOrder={selectedOrder}
            onCategoryChange={setSelectedCategory}
            onBrandChange={setSelectedBrand}
            onOrderChange={setSelectedOrder}
            onClear={handleClear}
          />
        </div>

        {/* Grid de productos */}
        <div className="col-12 col-lg-9">
          <ProductsGrid products={filtered} loading={loading} />
        </div>

      </div>
    </div>
  );
}