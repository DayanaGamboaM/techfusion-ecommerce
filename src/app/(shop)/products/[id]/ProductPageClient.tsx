'use client';

import { use } from 'react';
import { useProduct }    from '@/hooks/useProduct';
import { useCategories } from '@/hooks/useCategories';
import { useBrands }     from '@/hooks/useBrands';
import ProductGallery    from '@/components/products/ProductGallery';
import ProductInfo       from '@/components/products/ProductInfo';
import Link              from 'next/link';

interface ProductPageClientProps {
  params: Promise<{ id: string }>;
}

export default function ProductPageClient({ params }: ProductPageClientProps) {
  const { id }                      = use(params);
  const { product, loading, error } = useProduct(id);
  const { categories }              = useCategories();
  const { brands }                  = useBrands();

  const categoryName = categories.find((c) => c.id === product?.categoryId)?.name ?? '';
  const brandName    = brands.find((b) => b.id === product?.brandId)?.name ?? '';

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold mb-3">Producto no encontrado</h2>
        <p className="text-secondary mb-4">
          El producto que buscas no existe o fue eliminado.
        </p>
        <Link href="/" className="btn btn-primary">
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <nav className="mb-4">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item">
            <Link href="/" className="text-decoration-none">Inicio</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/products" className="text-decoration-none">Productos</Link>
          </li>
          <li className="breadcrumb-item active">{product.name}</li>
        </ol>
      </nav>

      <div className="row g-5">
        <div className="col-12 col-lg-6">
          <ProductGallery images={product.images} name={product.name} />
        </div>
        <div className="col-12 col-lg-6">
          <ProductInfo
            product={product}
            categoryName={categoryName}
            brandName={brandName}
          />
        </div>
      </div>
    </div>
  );
}