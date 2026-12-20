import Image from 'next/image';
import { DISPLAY_FONT, INK, PAPER, SPOT, type FreeTool } from '@/lib/data';

type ToolLink = { label: string; href: string };

/**
 * A tool's outside links, most useful first: its own website, a demo, a
 * download, then the code. The first one is the card's main button.
 */
export function toolLinks(tool: FreeTool): ToolLink[] {
  const links: ToolLink[] = [];
  if (tool.site) links.push({ label: 'Visit the website', href: tool.site });
  if (tool.demo) links.push({ label: 'Open the demo', href: tool.demo });
  if (tool.download) links.push({ label: 'Download', href: tool.download });
  links.push({ label: 'See the code', href: tool.code });
  return links;
}

/** The first link, for places with room for one button (the Home spotlight). */
export function toolAction(tool: FreeTool): ToolLink | null {
  const [first] = toolLinks(tool);
  return first.href === tool.code ? null : first;
}

/** True when the screenshot is roughly square or taller, so it needs a narrower frame. */
const isTallish = (ratio?: string) => {
  if (!ratio) return false;
  const [w, h] = ratio.split('/').map(Number);
  return w / h < 1.3;
};

/**
 * A free tool's picture: its screenshot inside an inked browser window (for
 * websites) or a Windows-style app window (for desktop apps), or,
 * while it has no screenshot yet, a screentone cover with its name (the same
 * treatment as the project cards).
 */
export default function ToolPreview({ tool, priority = false }: { tool: FreeTool; priority?: boolean }) {
  const address = tool.demo ? tool.demo.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'Coming soon';
  const isApp = tool.platform === 'windows';

  return (
    // A square app screenshot would tower over its text: keep it a little narrower.
    <div
      className="tool-preview"
      style={{
        background: PAPER,
        border: `4px solid ${INK}`,
        maxWidth: isTallish(tool.imageRatio) ? 520 : undefined,
        marginInline: 'auto',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          padding: '9px 12px',
          borderBottom: `4px solid ${INK}`,
          background: PAPER,
        }}
      >
        {isApp ? (
          <>
            <span style={{ width: 14, height: 14, background: SPOT, border: `2.5px solid ${INK}`, flex: 'none' }} />
            <span style={{ flex: 1, minWidth: 0, color: INK, fontSize: 14, fontWeight: 900 }}>{tool.name}</span>
            {/* Minimise, maximise and close, drawn in ink. */}
            <svg width="76" height="14" viewBox="0 0 76 14" fill="none" stroke={INK} strokeWidth="2.5" style={{ flex: 'none' }}>
              <path d="M2 7h12" />
              <rect x="31" y="1.5" width="11" height="11" />
              <path d="M62 1.5l11 11M73 1.5l-11 11" />
            </svg>
          </>
        ) : (
          <>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 11, height: 11, borderRadius: '50%', border: `2.5px solid ${INK}`, flex: 'none' }} />
            ))}
            <span
              style={{
                marginLeft: 8,
                minWidth: 0,
                flex: 1,
                padding: '3px 12px',
                border: `2.5px solid ${INK}`,
                borderRadius: 999,
                color: INK,
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {address}
            </span>
          </>
        )}
      </div>
      <div className="tool-shot" style={{ position: 'relative', aspectRatio: tool.imageRatio ?? '16 / 10', overflow: 'hidden' }}>
        {tool.image ? (
          <Image
            src={tool.image}
            alt={isApp ? `The ${tool.name} app window` : `The ${tool.name} website`}
            fill
            sizes="(max-width: 900px) 100vw, 620px"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            style={{ objectFit: 'cover', objectPosition: 'top left' }}
          />
        ) : (
          <div
            className="project-cover"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              padding: 20,
              backgroundColor: tool.coverBg,
              backgroundImage: tool.tone,
              backgroundSize: '12px 12px',
            }}
          >
            <span
              className="cover-title"
              style={{
                color: PAPER,
                fontFamily: DISPLAY_FONT,
                lineHeight: 1.05,
                textAlign: 'center',
                WebkitTextStroke: `2px ${INK}`,
                textShadow: `4px 4px 0 ${INK}`,
              }}
            >
              {tool.name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
