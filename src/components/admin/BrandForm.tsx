'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { brandSchema, BrandFormData } from '@/validations/brand.validations';
import { Brand } from '@/types';

interface BrandFormProps {
  initialData?: Brand | null;
  onSubmit:     (data: BrandFormData) => Promise<void>;
  onCancel:     () => void;
  loading:      boolean;
}

export default function BrandForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
}: BrandFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BrandFormData>({
    resolver: zodResolver(brandSchema),
    defaultValues: {
      name: initialData?.name ?? '',
      slug: initialData?.slug ?? '',
      logo: initialData?.logo ?? '',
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
          placeholder="Ej: Samsung"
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
          placeholder="Ej: samsung"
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
        <label className="form-label fw-semibold small">
          URL del Logo <span className="text-secondary fw-normal">(opcional)</span>
        </label>
        <input
          type="text"
          className={`form-control ${errors.logo ? 'is-invalid' : ''}`}
          placeholder="https://ejemplo.com/logo.png"
          {...register('logo')}
        />
        {errors.logo && (
          <div className="invalid-feedback">{errors.logo.message}</div>
        )}

        {/* Preview del logo */}
        {watch('logo') && !errors.logo && (
          <div className="mt-2">
            <img
              src={watch('logo')}
              alt="Preview logo"
              className="rounded border"
              style={{ height: '48px', objectFit: 'contain' }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        )}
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