import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight } from '@/components/icons';
import { SectionHeading, sectionStyle } from '@/components/ui';
import { BLUE, BODY, CERTS, DISPLAY_FONT, FREE_TOOLS, INK, MUTED, PAPER, PINK, PRODUCTS, PROJECTS, SPOT, YELLOW } from '@/lib/data';

/** One card per page, each printed on that page's own newsprint tint. */
const PAGES = [
  {
    href: '/work',
    title: 'Work',
    body: 'Websites and mobile apps I’ve built, and the tools behind them.',
    fact: `${PROJECTS.length} projects`,
    tint: YELLOW,
  },
  {
    href: '/products',
    title: 'Products',
    body: 'Apps I build and run for shops, starting with PartsPro.',
    fact: PRODUCTS.length === 1 ? '1 product' : `${PRODUCTS.length} products`,
    tint: PAPER,
    note: `New: ${PRODUCTS[0].name}`,
  },
  {
    href: '/free-tools',
    title: 'Free tools',
    body: 'Free websites and apps for community groups and everyday use.',
    fact: `${FREE_TOOLS.length} free tools`,
    tint: BLUE,
    note: `New: ${FREE_TOOLS[0].name}`,
  },
  {
    href: '/about',
    title: 'About',
    body: 'Where I’ve worked and studied, and the certificates I’ve earned.',
    fact: `${CERTS.length} certificates`,
    tint: PINK,
  },
];

/** A contents page for the rest of the site, right under the hero. */
export default function HomeGuide() {
  return (
    <section id="guide" aria-labelledby="guide-title" style={sectionStyle(PAPER)}>
      <div className="wrap">
        <SectionHeading id="guide-title" title="Have a look around" lead="Everything has its own page. Pick one to start." />
        <ul
          style={{
            listStyle: 'none',
            margin: '44px 0 0',
            padding: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
            gap: 26,
          }}
        >
          {PAGES.map((p, i) => (
            <li key={p.href} className="reveal" style={{ '--d': `${i * 90}ms` } as CSSProperties}>
              <Link
                href={p.href}
                className="guide-card"
                style={{
                  position: 'relative',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '24px 24px 22px',
                  background: p.tint,
                  color: INK,
                  border: `4px solid ${INK}`,
                  textDecoration: 'none',
                }}
              >
                {p.note && (
                  <span
                    style={{
                      position: 'absolute',
                      top: -16,
                      right: 16,
                      padding: '4px 12px',
                      background: SPOT,
                      color: PAPER,
                      border: `3px solid ${INK}`,
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 900,
                      transform: 'rotate(3deg)',
                    }}
                  >
                    {p.note}
                  </span>
                )}
                <span style={{ fontFamily: DISPLAY_FONT, fontSize: 32, lineHeight: 1.1 }}>{p.title}</span>
                <span style={{ marginTop: 10, color: BODY, fontSize: 16.5, lineHeight: 1.55 }}>{p.body}</span>
                <span
                  style={{
                    marginTop: 'auto',
                    paddingTop: 22,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <span style={{ color: MUTED, fontSize: 14.5, fontWeight: 900 }}>{p.fact}</span>
                  <span
                    className="guide-arrow"
                    aria-hidden="true"
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      width: 40,
                      height: 40,
                      flex: 'none',
                      background: INK,
                      color: PAPER,
                      borderRadius: '50%',
                    }}
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
