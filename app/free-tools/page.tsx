import type { Metadata } from 'next';
import FreeTools from '@/components/FreeTools';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Free tools',
  description:
    'Free websites and apps for charities, animal rescues, temples and community groups in Sri Lanka, built by Chathuranga Jayawardhana.',
};

export default function FreeToolsPage() {
  return (
    <>
      <PageHeader
        title="Free tools"
        lead="Websites and apps I build and give away for free, for charities, animal rescues, temples and community groups in Sri Lanka. Try the demos, or take the code and run it yourself."
      />
      <FreeTools />
    </>
  );
}
