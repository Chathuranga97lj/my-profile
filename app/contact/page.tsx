import type { Metadata } from 'next';
import Contact from '@/components/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email or WhatsApp Chathuranga about a project, a collaboration or a free tool for your cause.',
};

export default function ContactPage() {
  return <Contact heading="h1" />;
}
