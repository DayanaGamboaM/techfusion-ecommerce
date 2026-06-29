import { z } from 'zod';

export const brandSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .min(2, 'El nombre debe tener al menos 2 caracteres'),
  slug: z
    .string()
    .min(1, 'El slug es requerido')
    .regex(/^[a-z0-9-]+$/, 'El slug solo puede contener letras minúsculas, números y guiones'),
  logo: z.string().url('La URL del logo no es válida').optional().or(z.literal('')),
});

export type BrandFormData = z.infer<typeof brandSchema>;