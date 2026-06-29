'use client';

import { useState } from 'react';
import { useCategories } from '@/hooks/useCategories';
import { categoryService } from '@/services/categories/category.service';
import { CategoryFormData } from '@/validations/category.validations';
import { Category } from '@/types';
import CategoryForm from '@/components/admin/CategoryForm';

export default function CategoriesPage() {
  const { categories, loading, refetch } = useCategories();

  const [showForm, setShowForm]       = useState(false);
  const [editing, setEditing]         = useState<Category | null>(null);
  const [submitting, setSubmitting]   = useState(false);
  const [deletingId, setDeletingId]   = useState<string | null>(null);

  const handleCreate = async (data: CategoryFormData) => {
    try {
      setSubmitting(true);
      await categoryService.create(data);
      refetch();
      setShowForm(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (data: CategoryFormData) => {
    if (!editing) return;
    try {
      setSubmitting(true);
      await categoryService.update(editing.id, data);
      refetch();
      setEditing(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) return;
    try {
      setDeletingId(id);
      await categoryService.delete(id);
      refetch();
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (category: Category) => {
    setEditing(category);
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
          <h4 className="fw-bold mb-0">Categorías</h4>
          <p className="text-secondary small mb-0">
            Gestiona las categorías de productos
          </p>
        </div>
        {!showForm && !editing && (
          <button
            onClick={() => setShowForm(true)}
            className="btn btn-primary btn-sm"
          >
            + Nueva categoría
          </button>
        )}
      </div>

      {/* Formulario crear */}
      {showForm && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0 pt-4 px-4">
            <h6 className="fw-bold mb-0">Nueva categoría</h6>
          </div>
          <div className="card-body px-4 pb-4">
            <CategoryForm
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
            <CategoryForm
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
          ) : categories.length === 0 ? (
            <div className="text-center py-5 text-secondary">
              No hay categorías. Crea la primera.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3 small fw-semibold">Nombre</th>
                    <th className="py-3 small fw-semibold">Slug</th>
                    <th className="py-3 small fw-semibold">Estado</th>
                    <th className="py-3 small fw-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category.id}>
                      <td className="px-4 py-3 small fw-semibold">
                        {category.name}
                      </td>
                      <td className="py-3">
                        <code className="small">{category.slug}</code>
                      </td>
                      <td className="py-3">
                        <span className={`badge ${category.isActive ? 'bg-success' : 'bg-secondary'}`}>
                          {category.isActive ? 'Activa' : 'Inactiva'}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="d-flex gap-2">
                          <button
                            onClick={() => handleEdit(category)}
                            className="btn btn-outline-primary btn-sm"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDelete(category.id)}
                            disabled={deletingId === category.id}
                            className="btn btn-outline-danger btn-sm"
                          >
                            {deletingId === category.id ? (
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