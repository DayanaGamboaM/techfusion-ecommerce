import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="card h-100 shadow-sm border-0">

      {/* Imagen */}
      <div
        className="bg-light d-flex align-items-center justify-content-center rounded-top"
        style={{ height: '200px' }}
      >
        {product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="img-fluid"
            style={{ maxHeight: '180px', objectFit: 'contain' }}
          />
        ) : (
          <span style={{ fontSize: '4rem' }}>📦</span>
        )}
      </div>

      {/* Info */}
      <div className="card-body d-flex flex-column">
        <h6 className="card-title fw-semibold">{product.name}</h6>
        <p className="card-text text-secondary small flex-grow-1 line-clamp-2">
          {product.description}
        </p>
        <div className="d-flex align-items-center justify-content-between mt-3">
          <span className="fw-bold text-primary fs-5">
            ${product.price.toLocaleString()}
          </span>
          <button className="btn btn-primary btn-sm">
            Agregar 🛒
          </button>
        </div>
      </div>

    </div>
  );
}