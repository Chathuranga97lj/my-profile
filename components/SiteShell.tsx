'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer, { BackToTop, WhatsAppButton } from '@/components/Footer';
import { useReveal } from '@/components/useReveal';
import { useScrollEffects } from '@/components/useScrollEffects';

/**
 * Everything every page shares: the header with its tabs, the footer and the
 * floating buttons. It lives in the root layout, so it stays mounted while
 * you move between pages and only `children` changes.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { scrolled, showTop } = useScrollEffects();
  useReveal();

  // A new page may be shorter or longer than the last one: re-measure the
  // progress line and the timeline even if the scroll position didn't move.
  useEffect(() => {
    window.dispatchEvent(new Event('scroll'));
  }, [pathname]);

  return (
    <div className="site">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header scrolled={scrolled} pathname={pathname} />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
      {showTop && <BackToTop />}
    </div>
  );
}
