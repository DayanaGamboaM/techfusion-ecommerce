'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { categorySchema, CategoryFormData } from '@/validations/category.validations';
import { Category } from '@/types';

interface CategoryFormProps {
  initialData?: Category | null;
  onSubmit:     (data: CategoryFormData) => Promise<void>;
  onCancel:     () => void;
  loading:      boolean;
}

export default function CategoryForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
}: CategoryFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name:     initialData?.name     ?? '',
      slug:     initialData?.slug     ?? '',
      isActive: initialData?.isActive ?? true,
    },
  });

  // Auto generar slug desde el nombre
  const nameValue = watch('name');
  useEffect(() => {
    if (!initialData) {
      const slug = nameValue
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
      setValue('slug', slug);
    }
  }, [nameValue, setValue, initialData]);

  return (
    <div>
      <div className="mb-3">
        <label className="form-label fw-semibold small">Nombre</label>
        <input
          type="text"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          placeholder="Ej: Laptops"
          {...register('name')}
        />
        {errors.name && (
          <div className="invalid-feedback">{errors.name.message}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold small">Slug</label>
        <input
          type="text"
          className={`form-control ${errors.slug ? 'is-invalid' : ''}`}
          placeholder="Ej: laptops"
          {...register('slug')}
        />
        {errors.slug && (
          <div className="invalid-feedback">{errors.slug.message}</div>
        )}
        <small className="text-secondary">
          Se genera automáticamente desde el nombre
        </small>
      </div>

      <div className="mb-4">
        <div className="form-check form-switch">
          <input
            type="checkbox"
            className="form-check-input"
            id="isActive"
            {...register('isActive')}
          />
          <label className="form-check-label small fw-semibold" htmlFor="isActive">
            Categoría activa
          </label>
        </div>
      </div>

      <div className="d-flex gap-2 justify-content-end">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-outline-secondary"
          disabled={loading}
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" />
              Guardando...
            </>
          ) : (
            initialData ? 'Actualizar' : 'Crear'
          )}
        </button>
      </div>
    </div>
  );
}