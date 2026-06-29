import Hero from '@/components/common/Hero';
import CategoryBanner from '@/components/common/CategoryBanner';
import FeaturedProducts from '@/components/products/FeaturedProducts';
import { generateMetadata as genMeta } from '@/utils/metadata.utils';

export const metadata = genMeta({
  title:       'Inicio',
  description: 'Bienvenido a TechFusion. Encuentra los mejores productos tecnológicos.',
  path:        '/',
});

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryBanner />

      <section id="featured" className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4">Productos destacados</h2>
          <FeaturedProducts />
        </div>
      </section>
    </>
  );
}