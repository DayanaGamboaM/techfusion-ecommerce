import Link from 'next/link';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="card h-100 shadow-sm border-0">

      {/* Imagen */}
      <Link href={`/products/${product.id}`}>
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
      </Link>

      {/* Info */}
      <div className="card-body d-flex flex-column">
        <Link href={`/products/${product.id}`} className="text-decoration-none text-dark">
          <h6 className="card-title fw-semibold">{product.name}</h6>
        </Link>
        <p className="card-text text-secondary small flex-grow-1">
          {product.description}
        </p>
        <div className="d-flex align-items-center justify-content-between mt-3">
          <span className="fw-bold text-primary fs-5">
            ${product.price.toLocaleString()}
          </span>
          <Link
            href={`/products/${product.id}`}
            className="btn btn-primary btn-sm"
          >
            Ver detalle
          </Link>
        </div>
      </div>

    </div>
  );
}