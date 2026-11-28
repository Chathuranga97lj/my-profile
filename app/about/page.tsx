import type { Metadata } from 'next';
import Certificates from '@/components/Certificates';
import Experience from '@/components/Experience';
import HowIWork from '@/components/HowIWork';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'About',
  description: 'Where Chathuranga has worked and studied, his certificates, and how he likes to work.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About me"
        lead="Where I’ve worked and studied, the certificates I’ve earned, and the simple rules I follow on every project."
        sections={[
          { id: 'experience', label: 'Experience' },
          { id: 'certificates', label: 'Certificates' },
          { id: 'approach', label: 'How I work' },
        ]}
      />
      <Experience />
      <Certificates />
      <HowIWork />
    </>
  );
}
