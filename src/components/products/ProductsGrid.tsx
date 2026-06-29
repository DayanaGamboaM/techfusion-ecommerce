import { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductsGridProps {
  products: Product[];
  loading:  boolean;
}

export default function ProductsGrid({ products, loading }: ProductsGridProps) {
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-5">
        <span style={{ fontSize: '4rem' }}>🔍</span>
        <h5 className="fw-bold mt-3 mb-2">Sin resultados</h5>
        <p className="text-secondary small">
          No encontramos productos con esos filtros.
        </p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {products.map((product) => (
        <div key={product.id} className="col-12 col-sm-6 col-xl-4">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}