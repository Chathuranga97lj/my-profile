'use client';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowUpRight } from '@/components/icons';
import { LOGO_COLORS, ToolLogo } from '@/components/logos';
import { SectionHeading, TailLeft, sectionStyle } from '@/components/ui';
import { BLUE, BODY, DISPLAY_FONT, FREE_TOOLS, INK, MUTED, PAPER, PINK, PRODUCTS, PROJECTS, SKILL_GROUPS, SPOT, TEXT, TOOL_INFO, YELLOW } from '@/lib/data';

/**
 * Tool chips grouped by how often they're used. Hovering, focusing or tapping
 * a chip fills the speech bubble with a plain-language explanation and the
 * projects that used it; those jump down to the project card.
 *
 * The bubble sits in a sticky side column on wide screens. Once the layout
 * stacks (≤900px) that column would land below every group, out of sight, so
 * it is hidden and the same details open inside the tapped group's card
 * instead (`.skill-inline`). Both are always rendered; CSS picks one.
 */
export default function Skills({ onJump }: { onJump: (projectId: string) => void }) {
  const [tool, setTool] = useState<string | null>(null);
  const group = tool ? SKILL_GROUPS.find((g) => g.tools.includes(tool)) : undefined;

  return (
    <section id="skills" aria-labelledby="skills-title" className="halftone" style={sectionStyle(YELLOW)}>
      <div className="wrap">
        <SectionHeading
          id="skills-title"
          title="Tools I use"
          lead="Hover over or tap a tool to see what it does and where I’ve used it."
        />

        <div className="skills-layout" style={{ marginTop: 44 }}>
          <div style={{ display: 'grid', gap: 28 }}>
            {SKILL_GROUPS.map((g, gi) => (
              <div key={g.title} className="reveal" style={{ '--d': `${gi * 90}ms` } as CSSProperties}>
                <div style={{ padding: '22px 24px 24px', background: PAPER, border: `4px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}` }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '4px 16px',
                    }}
                  >
                    <h3 style={{ color: INK, fontFamily: DISPLAY_FONT, fontWeight: 400, fontSize: 24, lineHeight: 1.2 }}>{g.title}</h3>
                    <p style={{ color: MUTED, fontSize: 15 }}>{g.note}</p>
                  </div>
                  <ul style={{ listStyle: 'none', margin: '18px 0 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    {g.tools.map((name) => {
                      const on = tool === name;
                      return (
                        <li key={name}>
                          <button
                            type="button"
                            className="chip"
                            aria-pressed={on}
                            onMouseEnter={() => setTool(name)}
                            onFocus={() => setTool(name)}
                            onClick={() => setTool(name)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 9,
                              padding: '11px 18px 11px 14px',
                              background: on ? SPOT : PAPER,
                              color: on ? PAPER : INK,
                              border: `3px solid ${INK}`,
                              borderRadius: 999,
                              boxShadow: on ? `4px 4px 0 ${INK}` : `0 0 0 ${INK}`,
                              transform: on ? 'translate(-2px, -2px)' : 'translate(0px, 0px)',
                              fontWeight: 900,
                              fontSize: 16,
                              lineHeight: 1,
                              cursor: 'pointer',
                            }}
                          >
                            {/* Brand colour at rest; white on the blue fill once picked. */}
                            <ToolLogo name={name} color={on ? PAPER : LOGO_COLORS[name]} />
                            <span>{name}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Small screens: the details open right under the chips that were tapped. */}
                  {tool && group === g && (
                    <div
                      className="skill-inline"
                      aria-live="polite"
                      style={{
                        marginTop: 20,
                        padding: '20px 20px 22px',
                        background: PAPER,
                        border: `3px solid ${INK}`,
                        borderRadius: 24,
                        boxShadow: `5px 5px 0 ${SPOT}`,
                      }}
                    >
                      <ToolDetail key={tool} tool={tool} onJump={onJump} compact />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="reveal skill-detail" style={{ '--d': '160ms' } as CSSProperties}>
            <div
              aria-live="polite"
              style={{
                position: 'relative',
                minHeight: 300,
                padding: '30px 30px 32px',
                background: PAPER,
                border: `4px solid ${INK}`,
                borderRadius: 36,
                boxShadow: `8px 8px 0 ${INK}`,
              }}
            >
              <TailLeft top={46} />
              {tool ? (
                <>
                  <p style={{ color: SPOT, fontSize: 15, fontWeight: 900 }}>{group?.title}</p>
                  <ToolDetail key={tool} tool={tool} onJump={onJump} />
                </>
              ) : (
                <div>
                  <p style={{ color: INK, fontFamily: DISPLAY_FONT, fontSize: 28, lineHeight: 1.15 }}>Pick a tool</p>
                  <p style={{ marginTop: 12, color: BODY, fontSize: 17, lineHeight: 1.6 }}>
                    You’ll see what it does in plain words, and which of my projects use it.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * What a tool does and which projects used it. `compact` is the version that
 * opens inside a group card on small screens, so its heading drops a level.
 */
function ToolDetail({ tool, onJump, compact = false }: { tool: string; onJump: (projectId: string) => void; compact?: boolean }) {
  const usedIn = PROJECTS.filter((p) => p.tech.includes(tool));
  // Products and free tools live on their own pages, so they link there instead of scrolling.
  const elsewhere = [
    ...PRODUCTS.filter((x) => x.tech.includes(tool)).map((x) => ({
      id: x.id,
      name: x.name,
      href: `/products#product-${x.id}`,
      kind: 'product',
      bg: PINK,
    })),
    ...FREE_TOOLS.filter((x) => x.tech.includes(tool)).map((x) => ({
      id: x.id,
      name: x.name,
      href: `/free-tools#tool-${x.id}`,
      kind: 'free tool',
      bg: BLUE,
    })),
  ];
  const Heading = compact ? 'h4' : 'h3';

  return (
    <div className="bubble-in">
      <Heading
        style={{
          marginTop: compact ? 0 : 6,
          display: 'flex',
          alignItems: 'center',
          gap: compact ? 10 : 14,
          color: INK,
          fontFamily: DISPLAY_FONT,
          fontWeight: 400,
          fontSize: compact ? 26 : 'clamp(30px, 3.4vw, 40px)',
          lineHeight: 1.1,
        }}
      >
        <ToolLogo name={tool} size={compact ? 26 : 36} color={LOGO_COLORS[tool]} />
        <span>{tool}</span>
      </Heading>
      <p style={{ marginTop: compact ? 10 : 12, color: TEXT, fontSize: compact ? 17 : 18, lineHeight: 1.55 }}>{TOOL_INFO[tool]}</p>
      <p style={{ marginTop: compact ? 18 : 22, color: MUTED, fontSize: 14, fontWeight: 700 }}>Used in</p>
      {usedIn.length + elsewhere.length > 0 ? (
        <ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {usedIn.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="btn jump"
                onClick={() => onJump(p.id)}
                style={
                  {
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '9px 14px',
                    background: YELLOW,
                    color: INK,
                    border: `3px solid ${INK}`,
                    boxShadow: `3px 3px 0 ${INK}`,
                    '--hover-shadow': `5px 5px 0 ${INK}`,
                    fontWeight: 900,
                    fontSize: 15,
                    lineHeight: 1.2,
                    cursor: 'pointer',
                  } as CSSProperties
                }
              >
                <span>{p.name}</span>
                <ArrowDown />
              </button>
            </li>
          ))}
          {elsewhere.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="btn ext"
                style={
                  {
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '9px 14px',
                    background: t.bg,
                    color: INK,
                    border: `3px solid ${INK}`,
                    boxShadow: `3px 3px 0 ${INK}`,
                    '--hover-shadow': `5px 5px 0 ${INK}`,
                    fontWeight: 900,
                    fontSize: 15,
                    lineHeight: 1.2,
                    textDecoration: 'none',
                  } as CSSProperties
                }
              >
                <span>{t.name}</span>
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>({t.kind})</span>
                <ArrowUpRight />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ marginTop: 8, color: BODY, fontSize: 16 }}>Not linked to a specific project on this page.</p>
      )}
    </div>
  );
}
