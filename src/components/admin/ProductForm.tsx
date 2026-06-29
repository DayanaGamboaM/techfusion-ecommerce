'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema, ProductFormData } from '@/validations/product.validations';
import { Product, Category, Brand } from '@/types';
import ImageUploader from './ImageUploader';
interface ProductFormProps {
  initialData?: Product | null;
  categories:   Category[];
  brands:        Brand[];
  onSubmit:     (data: ProductFormData) => Promise<void>;
  onCancel:     () => void;
  loading:      boolean;
}

export default function ProductForm({
  initialData,
  categories,
  brands,
  onSubmit,
  onCancel,
  loading,
}: ProductFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: {
      name:        initialData?.name        ?? '',
      slug:        initialData?.slug        ?? '',
      description: initialData?.description ?? '',
      categoryId:  initialData?.categoryId  ?? '',
      brandId:     initialData?.brandId     ?? '',
      price:       initialData?.price       ?? 0,
      stock:       initialData?.stock       ?? 0,
      images:      initialData?.images      ?? [],
      featured:    initialData?.featured    ?? false,
      isActive:    initialData?.isActive    ?? true,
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
      <div className="row g-3">

        {/* Nombre */}
        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold small">Nombre</label>
          <input
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            placeholder="Ej: Laptop Pro X1"
            {...register('name')}
          />
          {errors.name && (
            <div className="invalid-feedback">{errors.name.message}</div>
          )}
        </div>

        {/* Slug */}
        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold small">Slug</label>
          <input
            type="text"
            className={`form-control ${errors.slug ? 'is-invalid' : ''}`}
            placeholder="Ej: laptop-pro-x1"
            {...register('slug')}
          />
          {errors.slug && (
            <div className="invalid-feedback">{errors.slug.message}</div>
          )}
          <small className="text-secondary">Se genera automáticamente</small>
        </div>

        {/* Descripción */}
        <div className="col-12">
          <label className="form-label fw-semibold small">Descripción</label>
          <textarea
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            rows={3}
            placeholder="Describe el producto..."
            {...register('description')}
          />
          {errors.description && (
            <div className="invalid-feedback">{errors.description.message}</div>
          )}
        </div>

        {/* Categoría */}
        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold small">Categoría</label>
          <select
            className={`form-select ${errors.categoryId ? 'is-invalid' : ''}`}
            {...register('categoryId')}
          >
            <option value="">Selecciona una categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <div className="invalid-feedback">{errors.categoryId.message}</div>
          )}
        </div>

        {/* Marca */}
        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold small">Marca</label>
          <select
            className={`form-select ${errors.brandId ? 'is-invalid' : ''}`}
            {...register('brandId')}
          >
            <option value="">Selecciona una marca</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
          {errors.brandId && (
            <div className="invalid-feedback">{errors.brandId.message}</div>
          )}
        </div>

        {/* Precio */}
        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold small">Precio</label>
          <div className="input-group">
            <span className="input-group-text">$</span>
            <input
              type="number"
              className={`form-control ${errors.price ? 'is-invalid' : ''}`}
              placeholder="0"
              min="0"
              step="0.01"
              {...register('price', { valueAsNumber: true })}
            />
            {errors.price && (
              <div className="invalid-feedback">{errors.price.message}</div>
            )}
          </div>
        </div>

        {/* Stock */}
        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold small">Stock</label>
          <input
            type="number"
            className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
            placeholder="0"
            min="0"
            {...register('stock', { valueAsNumber: true })}
          />
          {errors.stock && (
            <div className="invalid-feedback">{errors.stock.message}</div>
          )}
        </div>
        
        {/* Imágenes */}
        <div className="col-12">
          <ImageUploader
            images={watch('images') ?? []}
            onChange={(urls) => setValue('images', urls)}
          />
        </div>

        {/* Switches */}
        <div className="col-12 d-flex gap-4">
          <div className="form-check form-switch">
            <input
              type="checkbox"
              className="form-check-input"
              id="featured"
              {...register('featured')}
            />
            <label className="form-check-label small fw-semibold" htmlFor="featured">
              Destacado
            </label>
          </div>
          <div className="form-check form-switch">
            <input
              type="checkbox"
              className="form-check-input"
              id="isActive"
              {...register('isActive')}
            />
            <label className="form-check-label small fw-semibold" htmlFor="isActive">
              Activo
            </label>
          </div>
        </div>

      </div>

      {/* Botones */}
      <div className="d-flex gap-2 justify-content-end mt-4">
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