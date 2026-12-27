import type { CSSProperties } from 'react';
import { INK, type Product } from '@/lib/data';

/**
 * A product's cover: its real logo and name in its own brand colours, inside
 * the same inked, slightly crooked frame as the free tool pictures. Used until
 * the product has screenshots of its own.
 */
export default function ProductCover({ product }: { product: Product }) {
  const { bg, text, accent } = product.brand;

  // The wrapper is the size container the cqi units below measure against.
  return (
    <div style={{ containerType: 'inline-size' }}>
      <div
        className="tool-preview product-cover"
        style={
          {
            position: 'relative',
            overflow: 'hidden',
            aspectRatio: '16 / 11',
            display: 'grid',
            placeItems: 'center',
            alignContent: 'center',
            gap: '4cqi',
            padding: '8cqi',
            background: bg,
            border: `4px solid ${INK}`,
            '--accent': accent,
          } as CSSProperties
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- a small local SVG; nothing to optimise */}
        <img src={product.logo} alt="" width={120} height={120} className="product-mark" style={{ width: '26cqi', height: 'auto' }} />
        <p
          style={{
            margin: 0,
            color: text,
            fontWeight: 900,
            fontSize: '12cqi',
            lineHeight: 1,
            letterSpacing: '-0.01em',
            textAlign: 'center',
          }}
        >
          {product.wordmark[0]}
          <span style={{ color: accent }}>{product.wordmark[1]}</span>
        </p>
        <p
          style={{
            margin: 0,
            color: text,
            opacity: 0.78,
            fontSize: '3.6cqi',
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          {product.tagline}
        </p>
      </div>
    </div>
  );
}
