import Hero from '@/components/common/Hero';
import CategoryBanner from '@/components/common/CategoryBanner';
import { Product } from '@/types';
import ProductCard from '@/components/products/ProductCard';

// Datos temporales hasta conectar Firebase
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Laptop Pro X1',
    slug: 'laptop-pro-x1',
    description: 'Laptop de alto rendimiento para profesionales.',
    categoryId: 'laptops',
    brandId: 'brand-1',
    price: 1299,
    stock: 10,
    images: [],
    featured: true,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Smartphone Z50',
    slug: 'smartphone-z50',
    description: 'El smartphone más avanzado del mercado.',
    categoryId: 'smartphones',
    brandId: 'brand-2',
    price: 899,
    stock: 25,
    images: [],
    featured: true,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Audífonos UltraSound',
    slug: 'audifonos-ultrasound',
    description: 'Sonido envolvente con cancelación de ruido.',
    categoryId: 'audio',
    brandId: 'brand-3',
    price: 299,
    stock: 50,
    images: [],
    featured: true,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryBanner />

      {/* Productos destacados */}
      <section id="featured" className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4">Productos destacados</h2>
          <div className="row g-4">
            {mockProducts.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-lg-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}