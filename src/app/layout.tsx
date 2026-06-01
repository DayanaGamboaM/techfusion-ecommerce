import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/main.scss';
import MainLayout from '@/components/layout/MainLayout';
import BootstrapClient from '@/components/common/BootstrapClient';

export const metadata: Metadata = {
  title: 'TechFusion',
  description: 'Tu tienda de tecnología',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <BootstrapClient />
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  );
}