'use client';

import { useState } from 'react';
import { useBrands } from '@/hooks/useBrands';
import { brandService } from '@/services/brands/brand.service';
import { BrandFormData } from '@/validations/brand.validations';
import { Brand } from '@/types';
import BrandForm from '@/components/admin/BrandForm';

export default function BrandsPage() {
  const { brands, loading, refetch } = useBrands();

  const [showForm, setShowForm]     = useState(false);
  const [editing, setEditing]       = useState<Brand | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = async (data: BrandFormData) => {
    try {
      setSubmitting(true);
      await brandService.create({
        name: data.name,
        slug: data.slug,
        ...(data.logo ? { logo: data.logo } : {}),
      });
      refetch();
      setShowForm(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (data: BrandFormData) => {
    if (!editing) return;
    try {
      setSubmitting(true);
      await brandService.update(editing.id, {
        name: data.name,
        slug: data.slug,
        ...(data.logo ? { logo: data.logo } : {}),
      });
      refetch();
      setEditing(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta marca?')) return;
    try {
      setDeletingId(id);
      await brandService.delete(id);
      refetch();
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (brand: Brand) => {
    setEditing(brand);
    setShowForm(false);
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
          <h4 className="fw-bold mb-0">Marcas</h4>
          <p className="text-secondary small mb-0">
            Gestiona las marcas de productos
          </p>
        </div>
        {!showForm && !editing && (
          <button
            onClick={() => setShowForm(true)}
            className="btn btn-primary btn-sm"
          >
            + Nueva marca
          </button>
        )}
      </div>

      {/* Formulario crear */}
      {showForm && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0 pt-4 px-4">
            <h6 className="fw-bold mb-0">Nueva marca</h6>
          </div>
          <div className="card-body px-4 pb-4">
            <BrandForm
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
            <BrandForm
              initialData={editing}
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
          ) : brands.length === 0 ? (
            <div className="text-center py-5 text-secondary">
              No hay marcas. Crea la primera.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3 small fw-semibold">Logo</th>
                    <th className="py-3 small fw-semibold">Nombre</th>
                    <th className="py-3 small fw-semibold">Slug</th>
                    <th className="py-3 small fw-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {brands.map((brand) => (
                    <tr key={brand.id}>
                      <td className="px-4 py-3">
                        {brand.logo ? (
                          <img
                            src={brand.logo}
                            alt={brand.name}
                            className="rounded"
                            style={{ height: '32px', objectFit: 'contain' }}
                          />
                        ) : (
                          <span
                            className="bg-light border rounded d-flex align-items-center justify-content-center"
                            style={{ width: '32px', height: '32px', fontSize: '1rem' }}
                          >
                            ⭐
                          </span>
                        )}
                      </td>
                      <td className="py-3 small fw-semibold">{brand.name}</td>
                      <td className="py-3">
                        <code className="small">{brand.slug}</code>
                      </td>
                      <td className="py-3">
                        <div className="d-flex gap-2">
                          <button
                            onClick={() => handleEdit(brand)}
                            className="btn btn-outline-primary btn-sm"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDelete(brand.id)}
                            disabled={deletingId === brand.id}
                            className="btn btn-outline-danger btn-sm"
                          >
                            {deletingId === brand.id ? (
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