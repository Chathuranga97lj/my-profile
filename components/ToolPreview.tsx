import Image from 'next/image';
import { DISPLAY_FONT, INK, PAPER, type FreeTool } from '@/lib/data';

/**
 * A free tool's picture: its screenshot inside an inked browser window, or,
 * while it has no screenshot yet, a screentone cover with its name (the same
 * treatment as the project cards).
 */
export default function ToolPreview({ tool, priority = false }: { tool: FreeTool; priority?: boolean }) {
  const address = tool.demo ? tool.demo.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'Coming soon';

  return (
    <div className="tool-preview" style={{ background: PAPER, border: `4px solid ${INK}` }}>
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
      </div>
      <div className="tool-shot" style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
        {tool.image ? (
          <Image
            src={tool.image}
            alt={`The ${tool.name} website`}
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
