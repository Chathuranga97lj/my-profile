import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight } from '@/components/icons';
import { ToolLogo } from '@/components/logos';
import ToolPreview, { toolLinks } from '@/components/ToolPreview';
import { SectionHeading, sectionStyle } from '@/components/ui';
import { BODY, DISPLAY_FONT, FREE_TOOLS, INK, MUTED, PAPER, PINK, SPOT, YELLOW, type ToolStatus } from '@/lib/data';

const STATUS_STYLE: Record<ToolStatus, { bg: string; fg: string }> = {
  'Live demo': { bg: SPOT, fg: PAPER },
  'Ready to download': { bg: SPOT, fg: PAPER },
  'Being built': { bg: YELLOW, fg: INK },
};

/** "A", "A and B", "A, B and C". */
const listNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

/** The three promises every free tool keeps. Not a sequence, so no numbers. */
const PROMISES = [
  { title: 'Free to use', body: 'No fees and no adverts. Made for groups that would rather spend their money on their cause.' },
  { title: 'The code is open', body: 'Every tool’s code is on GitHub, so anyone can check it, run it or improve it.' },
  { title: 'Made for Sri Lanka', body: 'Built around how groups here actually work, in English and, where it helps, Sinhala.' },
];

const primaryBtn: CSSProperties = {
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

/**
 * The Free tools page: one wide card per tool (picture on one side, what it
 * does on the other, alternating sides), then an invitation to ask for one.
 */
export default function FreeTools() {
  return (
    <>
      <section id="tools" aria-labelledby="tools-title" style={sectionStyle(PAPER)}>
        <div className="wrap">
          <h2 id="tools-title" className="sr-only">
            The tools
          </h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 'clamp(56px, 8vw, 96px)' }}>
            {FREE_TOOLS.map((t, i) => {
              const status = STATUS_STYLE[t.status];
              return (
                <li key={t.id} id={`tool-${t.id}`}>
                  <article className={i % 2 ? 'tool-card is-flipped' : 'tool-card'}>
                    <div className="reveal tool-card-media">
                      <ToolPreview tool={t} priority={i === 0} />
                    </div>

                    <div className="reveal" style={{ '--d': '120ms' } as CSSProperties}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                        <span
                          style={{
                            padding: '4px 12px',
                            background: status.bg,
                            color: status.fg,
                            border: `2px solid ${INK}`,
                            borderRadius: 999,
                            fontSize: 13.5,
                            fontWeight: 900,
                          }}
                        >
                          {t.status}
                        </span>
                        {t.version && <span style={{ color: INK, fontSize: 14, fontWeight: 900 }}>{t.version}</span>}
                        <span style={{ color: MUTED, fontSize: 14, fontWeight: 700 }}>{t.years}</span>
                        {t.runsOn && (
                          <span style={{ color: MUTED, fontSize: 14, fontWeight: 700 }}>For {listNames(t.runsOn)}</span>
                        )}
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
                        {t.name}
                      </h3>
                      <p style={{ marginTop: 10, color: SPOT, fontSize: 17, fontWeight: 900 }}>For {t.madeFor.toLowerCase()}</p>
                      <p style={{ marginTop: 14, color: BODY, fontSize: 17.5, lineHeight: 1.65 }}>{t.desc}</p>

                      <p style={{ marginTop: 22, color: MUTED, fontSize: 14, fontWeight: 700 }}>What it does</p>
                      <ul className="tool-features" style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'grid', gap: 9 }}>
                        {t.features.map((f) => (
                          <li key={f} style={{ position: 'relative', paddingLeft: 28, color: INK, fontSize: 16.5, lineHeight: 1.5 }}>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <p style={{ marginTop: 22, color: MUTED, fontSize: 14, fontWeight: 700 }}>Built with</p>
                      <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {t.tech.map((name) => (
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

                      {t.helpers && t.helpers.length > 0 && (
                        <p style={{ marginTop: 18, color: BODY, fontSize: 15, lineHeight: 1.55 }}>
                          Built with help from {listNames(t.helpers)}.
                        </p>
                      )}

                      <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                        {toolLinks(t).map((link, li) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn ext"
                            style={
                              {
                                ...primaryBtn,
                                ...(li === 0
                                  ? { background: SPOT, color: PAPER, boxShadow: `5px 5px 0 ${INK}`, '--hover-shadow': `8px 8px 0 ${INK}` }
                                  : { background: PAPER, color: INK, boxShadow: `5px 5px 0 ${SPOT}`, '--hover-shadow': `8px 8px 0 ${SPOT}` }),
                              } as CSSProperties
                            }
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="promises" aria-labelledby="promises-title" className="halftone" style={sectionStyle(YELLOW)}>
        <div className="wrap">
          <SectionHeading id="promises-title" title="What “free” means here" />
          <ul
            style={{
              listStyle: 'none',
              margin: '40px 0 0',
              padding: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
              gap: 26,
            }}
          >
            {PROMISES.map((p, i) => (
              <li
                key={p.title}
                className="reveal"
                style={
                  {
                    '--d': `${i * 90}ms`,
                    padding: '24px 24px 26px',
                    background: PAPER,
                    border: `4px solid ${INK}`,
                    boxShadow: `8px 8px 0 ${INK}`,
                  } as CSSProperties
                }
              >
                <h3 style={{ color: INK, fontFamily: DISPLAY_FONT, fontWeight: 400, fontSize: 24, lineHeight: 1.2 }}>{p.title}</h3>
                <p style={{ marginTop: 10, color: BODY, fontSize: 16.5, lineHeight: 1.6 }}>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ask" aria-labelledby="ask-title" style={sectionStyle(PINK)}>
        <div className="wrap">
          <div
            className="reveal ask-panel"
            style={{
              position: 'relative',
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
              Does your group need a free tool?
            </h2>
            <p style={{ marginTop: 16, maxWidth: '38em', color: BODY, fontSize: 18, lineHeight: 1.65 }}>
              If you run a charity, an animal rescue, a temple, a school or a community group, tell me what would make your
              work easier. I’m always looking for the next free tool to build.
            </p>
            <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <Link
                href="/contact"
                className="btn"
                style={
                  {
                    ...primaryBtn,
                    background: INK,
                    color: PAPER,
                    boxShadow: `5px 5px 0 ${SPOT}`,
                    '--hover-shadow': `8px 8px 0 ${SPOT}`,
                  } as CSSProperties
                }
              >
                Tell me what you need
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
