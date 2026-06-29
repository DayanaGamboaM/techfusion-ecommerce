import { MetadataRoute } from 'next';
import { SITE }           from '@/constants/site.constants';
import { productService } from '@/services/products/product.service';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await productService.getActive();

  const productUrls = products.map((product) => ({
    url:          `${SITE.url}/products/${product.id}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: 'weekly' as const,
    priority:     0.8,
  }));

  return [
    {
      url:             SITE.url,
      lastModified:    new Date(),
      changeFrequency: 'daily',
      priority:        1,
    },
    {
      url:             `${SITE.url}/products`,
      lastModified:    new Date(),
      changeFrequency: 'daily',
      priority:        0.9,
    },
    ...productUrls,
  ];
}