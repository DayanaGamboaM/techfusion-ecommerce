'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cart.store';

interface ProductInfoProps {
  product:      Product;
  categoryName: string;
  brandName:    string;
}

export default function ProductInfo({
  product,
  categoryName,
  brandName,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleDecrease = () => {
    if (quantity > 1) setQuantity((q) => q - 1);
  };

  const handleIncrease = () => {
    if (quantity < product.stock) setQuantity((q) => q + 1);
  };

  return (
    <div>

      {/* Breadcrumb */}
      <p className="text-secondary small mb-2">
        {categoryName} / {brandName}
      </p>

      {/* Nombre */}
      <h1 className="fw-bold fs-2 mb-3">{product.name}</h1>

      {/* Precio */}
      <div className="mb-4">
        <span className="fw-bold text-primary" style={{ fontSize: '2rem' }}>
          ${product.price.toLocaleString()}
        </span>
      </div>

      {/* Descripción */}
      <p className="text-secondary mb-4">{product.description}</p>

      {/* Stock */}
      <div className="mb-4">
        {product.stock > 0 ? (
          <span className="badge bg-success-subtle text-success fw-semibold px-3 py-2">
            ✓ En stock ({product.stock} disponibles)
          </span>
        ) : (
          <span className="badge bg-danger-subtle text-danger fw-semibold px-3 py-2">
            Sin stock
          </span>
        )}
      </div>

      {/* Cantidad */}
      {product.stock > 0 && (
        <div className="mb-4">
          <label className="form-label fw-semibold small">Cantidad</label>
          <div className="d-flex align-items-center gap-2">
            <button
              onClick={handleDecrease}
              disabled={quantity <= 1}
              className="btn btn-outline-secondary"
              style={{ width: '40px', height: '40px' }}
            >
              −
            </button>
            <span className="fw-semibold fs-5" style={{ minWidth: '40px', textAlign: 'center' }}>
              {quantity}
            </span>
            <button
              onClick={handleIncrease}
              disabled={quantity >= product.stock}
              className="btn btn-outline-secondary"
              style={{ width: '40px', height: '40px' }}
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* Botones */}
      <div className="d-flex gap-3 flex-wrap">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0 || added}
          className={`btn btn-lg px-5 fw-semibold ${
            added ? 'btn-success' : 'btn-primary'
          }`}
        >
          {added ? '✓ Agregado' : '🛒 Agregar al carrito'}
        </button>
      </div>

      {/* Detalles */}
      <div className="mt-4 pt-4 border-top">
        <div className="row g-2">
          <div className="col-6">
            <small className="text-secondary">Categoría</small>
            <p className="fw-semibold small mb-0">{categoryName}</p>
          </div>
          <div className="col-6">
            <small className="text-secondary">Marca</small>
            <p className="fw-semibold small mb-0">{brandName}</p>
          </div>
        </div>
      </div>

    </div>
  );
}