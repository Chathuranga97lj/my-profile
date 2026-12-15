import type { Metadata } from 'next';
import FreeTools from '@/components/FreeTools';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Free tools',
  description:
    'Free websites and apps by Chathuranga Jayawardhana, for community groups in Sri Lanka and for anyone who needs them.',
};

export default function FreeToolsPage() {
  return (
    <>
      <PageHeader
        title="Free tools"
        lead="Websites and apps I build and give away for free, for charities and community groups in Sri Lanka and for anyone who needs them. Try a demo, download an app, or take the code and run it yourself."
      />
      <FreeTools />
    </>
  );
}
