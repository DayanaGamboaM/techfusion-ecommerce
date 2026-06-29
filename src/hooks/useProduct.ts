import { useState, useEffect } from 'react';
import { productService } from '@/services/products/product.service';
import { Product } from '@/types';

interface UseProductReturn {
  product: Product | null;
  loading: boolean;
  error:   string | null;
}

export function useProduct(id: string): UseProductReturn {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productService.getById(id);
        setProduct(data);
      } catch (err) {
        setError('Error al cargar el producto');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetch();
  }, [id]);

  return { product, loading, error };
}