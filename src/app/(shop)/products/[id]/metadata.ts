import { productService } from '@/services/products/product.service';
import { generateMetadata } from '@/utils/metadata.utils';
import { Metadata } from 'next';

export async function generateProductMetadata(id: string): Promise<Metadata> {
  try {
    const product = await productService.getById(id);

    if (!product) {
      return generateMetadata({ title: 'Producto no encontrado' });
    }

    return generateMetadata({
      title:       product.name,
      description: product.description,
      image:       product.images[0] ?? undefined,
      path:        `/products/${id}`,
    });
  } catch {
    return generateMetadata({ title: 'Producto' });
  }
}