'use client';

import { useFeaturedProducts } from '@/hooks';
import ProductCard from './ProductCard';

export default function FeaturedProducts() {
  const { products, loading, error } = useFeaturedProducts();

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center text-secondary py-4">
        No hay productos destacados por ahora.
      </div>
    );
  }

  return (
    <div className="row g-4">
      {products.map((product) => (
        <div key={product.id} className="col-12 col-sm-6 col-lg-4">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}