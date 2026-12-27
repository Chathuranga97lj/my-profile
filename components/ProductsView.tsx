import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ToolLogo } from '@/components/logos';
import ProductCover from '@/components/ProductCover';
import { sectionStyle } from '@/components/ui';
import { BODY, DISPLAY_FONT, INK, LINKS, MUTED, PAPER, PINK, PRODUCTS, SPOT, YELLOW } from '@/lib/data';

const btn: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 9,
  padding: '13px 20px',
  border: `3px solid ${INK}`,
  fontWeight: 900,
  fontSize: 16.5,
  lineHeight: 1.2,
  textDecoration: 'none',
};

/** "A", "A and B", "A, B and C". */
const listNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

/**
 * The Products page: apps run as a business. Each product gets a wide card
 * (cover on one side, what it does on the other) and its plans below it,
 * then one invitation to get in touch.
 */
export default function ProductsView() {
  return (
    <>
      <section id="products" aria-labelledby="products-title" style={sectionStyle(PAPER)}>
        <div className="wrap">
          <h2 id="products-title" className="sr-only">
            The products
          </h2>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'grid',
              gap: 'clamp(64px, 9vw, 112px)',
            }}
          >
            {PRODUCTS.map((p, i) => (
              <li key={p.id} id={`product-${p.id}`}>
                <article>
                  <div className={i % 2 ? 'tool-card is-flipped' : 'tool-card'}>
                    <div className="reveal tool-card-media">
                      <ProductCover product={p} />
                    </div>

                    <div className="reveal" style={{ '--d': '120ms' } as CSSProperties}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <span
                          style={{
                            padding: '4px 12px',
                            background: YELLOW,
                            color: INK,
                            border: `2px solid ${INK}`,
                            borderRadius: 999,
                            fontSize: 13.5,
                            fontWeight: 900,
                          }}
                        >
                          {p.status}
                        </span>
                        <span
                          style={{
                            color: MUTED,
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          For {listNames(p.runsOn)}
                        </span>
                      </div>
                      <h3
                        style={{
                          marginTop: 14,
                          color: INK,
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 400,
                          fontSize: 'clamp(32px, 3.6vw, 46px)',
                          lineHeight: 1.05,
                        }}
                      >
                        {p.name}
                      </h3>
                      <p
                        style={{
                          marginTop: 10,
                          color: SPOT,
                          fontSize: 17,
                          fontWeight: 900,
                        }}
                      >
                        For {p.madeFor.toLowerCase()}
                      </p>
                      <p
                        style={{
                          marginTop: 14,
                          color: BODY,
                          fontSize: 17.5,
                          lineHeight: 1.65,
                        }}
                      >
                        {p.desc}
                      </p>
                      <p
                        style={{
                          marginTop: 10,
                          color: BODY,
                          fontSize: 16,
                          lineHeight: 1.6,
                          fontStyle: 'italic',
                        }}
                      >
                        {p.origin}
                      </p>

                      <p
                        style={{
                          marginTop: 22,
                          color: MUTED,
                          fontSize: 14,
                          fontWeight: 700,
                        }}
                      >
                        What it does
                      </p>
                      <ul
                        className="tool-features"
                        style={{
                          listStyle: 'none',
                          margin: '10px 0 0',
                          padding: 0,
                          display: 'grid',
                          gap: 9,
                        }}
                      >
                        {p.features.map((f) => (
                          <li
                            key={f}
                            style={{
                              position: 'relative',
                              paddingLeft: 28,
                              color: INK,
                              fontSize: 16.5,
                              lineHeight: 1.5,
                            }}
                          >
                            {f}
                          </li>
                        ))}
                      </ul>

                      <p
                        style={{
                          marginTop: 22,
                          color: MUTED,
                          fontSize: 14,
                          fontWeight: 700,
                        }}
                      >
                        Built with
                      </p>
                      <ul
                        style={{
                          listStyle: 'none',
                          margin: '8px 0 0',
                          padding: 0,
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 8,
                        }}
                      >
                        {p.tech.map((name) => (
                          <li
                            key={name}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 7,
                              padding: '5px 11px 5px 9px',
                              background: PAPER,
                              color: INK,
                              border: `2px solid ${INK}`,
                              fontSize: 13.5,
                              fontWeight: 700,
                              lineHeight: 1.3,
                            }}
                          >
                            <ToolLogo name={name} size={15} />
                            <span>{name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Plans: what each one allows. Prices are agreed with each shop. */}
                  <div className="reveal" style={{ marginTop: 'clamp(40px, 6vw, 64px)' }}>
                    <h4
                      style={{
                        color: INK,
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 400,
                        fontSize: 26,
                        lineHeight: 1.2,
                      }}
                    >
                      {p.name} plans
                    </h4>
                    <ul
                      style={{
                        listStyle: 'none',
                        margin: '18px 0 0',
                        padding: 0,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
                        gap: 18,
                      }}
                    >
                      {p.plans.map((plan, pi) => (
                        <li
                          key={plan.name}
                          className="plan-card"
                          style={{
                            position: 'relative',
                            padding: '20px 20px 18px',
                            background: pi === 0 ? YELLOW : PAPER,
                            border: `3px solid ${INK}`,
                          }}
                        >
                          {plan.note && (
                            <span
                              style={{
                                position: 'absolute',
                                top: -14,
                                right: 14,
                                padding: '3px 10px',
                                background: SPOT,
                                color: PAPER,
                                border: `2px solid ${INK}`,
                                borderRadius: 999,
                                fontSize: 12.5,
                                fontWeight: 900,
                              }}
                            >
                              {plan.note}
                            </span>
                          )}
                          <p
                            style={{
                              color: INK,
                              fontFamily: DISPLAY_FONT,
                              fontSize: 22,
                              lineHeight: 1.2,
                            }}
                          >
                            {plan.name}
                          </p>
                          <dl
                            style={{
                              margin: '14px 0 0',
                              display: 'grid',
                              gridTemplateColumns: 'auto 1fr',
                              gap: '6px 14px',
                              fontSize: 15.5,
                            }}
                          >
                            <dt style={{ color: MUTED, fontWeight: 700 }}>Branches</dt>
                            <dd style={{ margin: 0, color: INK, fontWeight: 900 }}>{plan.branches}</dd>
                            <dt style={{ color: MUTED, fontWeight: 700 }}>People</dt>
                            <dd style={{ margin: 0, color: INK, fontWeight: 900 }}>{plan.people}</dd>
                          </dl>
                        </li>
                      ))}
                    </ul>
                    <p
                      style={{
                        marginTop: 16,
                        maxWidth: '44em',
                        color: BODY,
                        fontSize: 15.5,
                        lineHeight: 1.6,
                      }}
                    >
                      {p.plansNote}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ask" aria-labelledby="ask-title" style={sectionStyle(PINK)}>
        <div className="wrap">
          <div
            className="reveal"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              background: PAPER,
              border: `4px solid ${INK}`,
              borderRadius: 40,
              boxShadow: `10px 10px 0 ${INK}`,
            }}
          >
            <h2
              id="ask-title"
              style={{
                maxWidth: '16em',
                color: INK,
                fontFamily: DISPLAY_FONT,
                fontWeight: 400,
                fontSize: 'clamp(30px, 4vw, 50px)',
                lineHeight: 1.08,
              }}
            >
              Run a parts shop?
            </h2>
            <p
              style={{
                marginTop: 16,
                maxWidth: '38em',
                color: BODY,
                fontSize: 18,
                lineHeight: 1.65,
              }}
            >
              Tell me about your shop, how many branches you have and how you keep stock today. I’ll let you know when PartsPro is on Google
              Play and help you move your parts across.
            </p>
            <div
              style={{
                marginTop: 26,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              <Link
                href="/contact"
                className="btn"
                style={
                  {
                    ...btn,
                    background: INK,
                    color: PAPER,
                    boxShadow: `5px 5px 0 ${SPOT}`,
                    '--hover-shadow': `8px 8px 0 ${SPOT}`,
                  } as CSSProperties
                }
              >
                Tell me about your shop
              </Link>
              <a
                href={LINKS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ext"
                style={
                  {
                    ...btn,
                    background: PAPER,
                    color: INK,
                    boxShadow: `5px 5px 0 ${SPOT}`,
                    '--hover-shadow': `8px 8px 0 ${SPOT}`,
                  } as CSSProperties
                }
              >
                Message me on WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
