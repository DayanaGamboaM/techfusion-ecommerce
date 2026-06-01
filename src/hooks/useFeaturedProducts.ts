import { useState, useEffect } from 'react';
import { productService } from '@/services/products/product.service';
import { Product } from '@/types';

interface UseFeaturedProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
}

export function useFeaturedProducts(): UseFeaturedProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productService.getFeatured();
        setProducts(data);
      } catch (err) {
        setError('Error al cargar los productos destacados');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, []);

  return { products, loading, error };
}