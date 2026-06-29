'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cart.store';

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container py-5 text-center">
        <span style={{ fontSize: '5rem' }}>🛒</span>
        <h2 className="fw-bold mt-3 mb-2">Tu carrito está vacío</h2>
        <p className="text-secondary mb-4">
          Agrega productos para comenzar tu compra
        </p>
        <Link href="/" className="btn btn-primary px-5">
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Carrito de compras</h2>

      <div className="row g-4">

        {/* Items */}
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              {items.map((item, index) => (
                <div
                  key={item.product.id}
                  className={`p-4 d-flex align-items-center gap-3 ${
                    index < items.length - 1 ? 'border-bottom' : ''
                  }`}
                >
                  {/* Imagen */}
                  <div
                    className="bg-light rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '80px', height: '80px' }}
                  >
                    {item.product.images.length > 0 ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="img-fluid"
                        style={{ maxHeight: '70px', objectFit: 'contain' }}
                      />
                    ) : (
                      <span style={{ fontSize: '2rem' }}>📦</span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-grow-1">
                    <h6 className="fw-semibold mb-1">{item.product.name}</h6>
                    <p className="text-primary fw-bold mb-0">
                      ${item.product.price.toLocaleString()}
                    </p>
                  </div>

                  {/* Cantidad */}
                  <div className="d-flex align-items-center gap-2">
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity - 1)}
                      className="btn btn-outline-secondary btn-sm"
                      style={{ width: '32px', height: '32px', padding: 0 }}
                    >
                      −
                    </button>
                    <span className="fw-semibold" style={{ minWidth: '24px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      className="btn btn-outline-secondary btn-sm"
                      style={{ width: '32px', height: '32px', padding: 0 }}
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-end" style={{ minWidth: '80px' }}>
                    <p className="fw-bold mb-0">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </p>
                  </div>

                  {/* Eliminar */}
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="btn btn-outline-danger btn-sm"
                  >
                    ✕
                  </button>

                </div>
              ))}
            </div>
          </div>

          {/* Limpiar carrito */}
          <button
            onClick={clearCart}
            className="btn btn-outline-secondary btn-sm mt-3"
          >
            Vaciar carrito
          </button>
        </div>

        {/* Resumen */}
        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Resumen</h5>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary small">Subtotal</span>
                <span className="fw-semibold">${totalPrice().toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary small">Envío</span>
                <span className="text-success fw-semibold small">Gratis</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold">Total</span>
                <span className="fw-bold text-primary fs-5">
                  ${totalPrice().toLocaleString()}
                </span>
              </div>

              <button className="btn btn-primary w-100 fw-semibold">
                Proceder al pago
              </button>

              <Link
                href="/"
                className="btn btn-outline-secondary w-100 mt-2"
              >
                Seguir comprando
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}