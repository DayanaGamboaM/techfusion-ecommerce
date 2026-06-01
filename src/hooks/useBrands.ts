import { useState, useEffect } from 'react';
import { brandService } from '@/services/brands/brand.service';
import { Brand } from '@/types';

interface UseBrandsReturn {
  brands: Brand[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useBrands(): UseBrandsReturn {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await brandService.getAll();
      setBrands(data);
    } catch (err) {
      setError('Error al cargar las marcas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  return {
    brands,
    loading,
    error,
    refetch: fetchBrands,
  };
}