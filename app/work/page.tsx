import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui';
import WorkView from '@/components/WorkView';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Websites and mobile apps Chathuranga has built, and the tools he builds them with.',
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="My work"
        lead="Websites and mobile apps I’ve built for companies and clients, and the tools I build them with."
        sections={[
          { id: 'projects', label: 'Projects' },
          { id: 'skills', label: 'Tools I use' },
        ]}
      />
      <WorkView />
    </>
  );
}
