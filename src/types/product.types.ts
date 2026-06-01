export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;

  categoryId: string;
  brandId: string;

  price: number;
  stock: number;

  images: string[];

  featured: boolean;
  isActive: boolean;

  createdAt: string;
  updatedAt: string;
}