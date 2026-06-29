'use client';

import { useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useBrands } from '@/hooks/useBrands';
import { productService } from '@/services/products/product.service';
import { ProductFormData } from '@/validations/product.validations';
import { Product } from '@/types';
import ProductForm from '@/components/admin/ProductForm';

export default function AdminProductsPage() {
  const { products, loading, refetch }     = useProducts();
  const { categories }                     = useCategories();
  const { brands }                         = useBrands();

  const [showForm, setShowForm]     = useState(false);
  const [editing, setEditing]       = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = async (data: ProductFormData) => {
    try {
      setSubmitting(true);
      await productService.create({
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      refetch();
      setShowForm(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (data: ProductFormData) => {
    if (!editing) return;
    try {
      setSubmitting(true);
      await productService.update(editing.id, data);
      refetch();
      setEditing(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
      setDeletingId(id);
      await productService.delete(id);
      refetch();
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (product: Product) => {
    setEditing(product);
    setShowForm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditing(null);
  };

  return (
    <div className="p-4">

      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="fw-bold mb-0">Productos</h4>
          <p className="text-secondary small mb-0">
            Gestiona el catálogo de productos
          </p>
        </div>
        {!showForm && !editing && (
          <button
            onClick={() => setShowForm(true)}
            className="btn btn-primary btn-sm"
          >
            + Nuevo producto
          </button>
        )}
      </div>

      {/* Formulario crear */}
      {showForm && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0 pt-4 px-4">
            <h6 className="fw-bold mb-0">Nuevo producto</h6>
          </div>
          <div className="card-body px-4 pb-4">
            <ProductForm
              categories={categories}
              brands={brands}
              onSubmit={handleCreate}
              onCancel={handleCancel}
              loading={submitting}
            />
          </div>
        </div>
      )}

      {/* Formulario editar */}
      {editing && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0 pt-4 px-4">
            <h6 className="fw-bold mb-0">Editar: {editing.name}</h6>
          </div>
          <div className="card-body px-4 pb-4">
            <ProductForm
              initialData={editing}
              categories={categories}
              brands={brands}
              onSubmit={handleUpdate}
              onCancel={handleCancel}
              loading={submitting}
            />
          </div>
        </div>
      )}

      {/* Tabla */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-5 text-secondary">
              No hay productos. Crea el primero.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3 small fw-semibold">Producto</th>
                    <th className="py-3 small fw-semibold">Precio</th>
                    <th className="py-3 small fw-semibold">Stock</th>
                    <th className="py-3 small fw-semibold">Destacado</th>
                    <th className="py-3 small fw-semibold">Estado</th>
                    <th className="py-3 small fw-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td className="px-4 py-3">
                        <p className="small fw-semibold mb-0">{product.name}</p>
                        <small className="text-secondary">{product.slug}</small>
                      </td>
                      <td className="py-3 small fw-semibold text-primary">
                        ${product.price.toLocaleString()}
                      </td>
                      <td className="py-3 small">{product.stock}</td>
                      <td className="py-3">
                        {product.featured ? (
                          <span className="badge bg-warning text-dark">⭐ Sí</span>
                        ) : (
                          <span className="badge bg-light text-secondary">No</span>
                        )}
                      </td>
                      <td className="py-3">
                        <span className={`badge ${product.isActive ? 'bg-success' : 'bg-secondary'}`}>
                          {product.isActive ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="d-flex gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="btn btn-outline-primary btn-sm"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            disabled={deletingId === product.id}
                            className="btn btn-outline-danger btn-sm"
                          >
                            {deletingId === product.id ? (
                              <span className="spinner-border spinner-border-sm" />
                            ) : (
                              'Eliminar'
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}