import type { Metadata } from 'next';
import ProductsView from '@/components/ProductsView';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Apps Chathuranga Jayawardhana builds and runs for businesses in Sri Lanka, starting with PartsPro for vehicle spare parts shops.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        lead="Apps I build and run myself, for shops and businesses in Sri Lanka. The first is PartsPro, for vehicle spare parts shops."
      />
      <ProductsView />
    </>
  );
}
