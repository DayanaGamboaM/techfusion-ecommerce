import { generateProductMetadata } from './metadata';
import ProductPageClient           from './ProductPageClient';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  return generateProductMetadata(id);
}

export default function ProductPage({ params }: ProductPageProps) {
  return <ProductPageClient params={params} />;
}