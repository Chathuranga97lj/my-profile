import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight } from '@/components/icons';
import ToolPreview, { toolAction } from '@/components/ToolPreview';
import { sectionStyle } from '@/components/ui';
import { BLUE, BODY, DISPLAY_FONT, FREE_TOOLS, INK, PAPER, SPOT } from '@/lib/data';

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

/** Home page: the newest free tool (the first in FREE_TOOLS), tilted like a pinned print. */
export default function ToolSpotlight() {
  const tool = FREE_TOOLS[0];
  const action = toolAction(tool);

  return (
    <section id="spotlight" aria-labelledby="spotlight-title" className="halftone" style={sectionStyle(BLUE)}>
      <div className="wrap spotlight-grid">
        <div className="reveal">
          <p style={{ color: SPOT, fontSize: 16, fontWeight: 900 }}>Newest free tool</p>
          <h2
            id="spotlight-title"
            style={{
              marginTop: 8,
              color: INK,
              fontFamily: DISPLAY_FONT,
              fontWeight: 400,
              fontSize: 'clamp(36px, 5vw, 60px)',
              lineHeight: 1.04,
            }}
          >
            {tool.name}
          </h2>
          <p style={{ marginTop: 16, maxWidth: '32em', color: BODY, fontSize: 18, lineHeight: 1.65 }}>{tool.desc}</p>
          <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {action && (
              <a
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ext"
                style={
                  {
                    ...btn,
                    background: SPOT,
                    color: PAPER,
                    boxShadow: `5px 5px 0 ${INK}`,
                    '--hover-shadow': `8px 8px 0 ${INK}`,
                  } as CSSProperties
                }
              >
                <span>{action.label}</span>
                <ArrowUpRight />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            <Link
              href="/free-tools"
              className="btn"
              style={
                {
                  ...btn,
                  background: PAPER,
                  color: INK,
                  boxShadow: `5px 5px 0 ${INK}`,
                  '--hover-shadow': `8px 8px 0 ${INK}`,
                } as CSSProperties
              }
            >
              See all free tools
            </Link>
          </div>
        </div>
        <div className="reveal spotlight-media" style={{ '--d': '140ms' } as CSSProperties}>
          <ToolPreview tool={tool} />
        </div>
      </div>
    </section>
  );
}
