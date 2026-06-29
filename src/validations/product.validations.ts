import { z } from 'zod';

export const productSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres'),
  slug: z
    .string()
    .min(1, 'El slug es requerido')
    .regex(/^[a-z0-9-]+$/, 'El slug solo puede contener letras minúsculas, números y guiones'),
  description: z
    .string()
    .min(1, 'La descripción es requerida')
    .min(10, 'La descripción debe tener al menos 10 caracteres'),
  categoryId: z
    .string()
    .min(1, 'La categoría es requerida'),
  brandId: z
    .string()
    .min(1, 'La marca es requerida'),
  price: z
    .number()
    .min(1, 'El precio debe ser mayor a 0'),
  stock: z
    .number()
    .min(0, 'El stock no puede ser negativo'),
  images:   z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export type ProductFormData = z.infer<typeof productSchema>;