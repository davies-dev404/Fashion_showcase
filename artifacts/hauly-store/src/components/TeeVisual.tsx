import type { Product } from '@/data/products';

export function TeeVisual({ product }: { product: Product }) {
  return (
    <svg viewBox="0 0 520 600" role="img" aria-label={`${product.name} front view`} className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`fabric-${product.id}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={product.accent} />
          <stop offset=".5" stopColor={product.accent} />
          <stop offset="1" stopColor={product.background} />
        </linearGradient>
        <filter id={`soft-${product.id}`}><feGaussianBlur stdDeviation="1.8" /></filter>
      </defs>
      <path d="M170 82 78 142l55 116 58-35v248c0 25 20 45 45 45h58c25 0 45-20 45-45V223l58 35 55-116-92-60-54 50h-88l-53-50Z" fill={`url(#fabric-${product.id})`} stroke={product.ink} strokeOpacity=".16" strokeWidth="3" />
      <path d="M214 132c6 23 86 23 92 0" fill="none" stroke={product.ink} strokeOpacity=".23" strokeWidth="5" />
      <path d="M161 101 105 142M359 101l56 41" stroke={product.ink} strokeOpacity=".1" strokeWidth="3" />
      <path d="M146 245c80 17 151 17 228 0" fill="none" stroke={product.ink} strokeOpacity=".08" strokeWidth="2" />
      <text x="260" y="335" fill={product.ink} fillOpacity=".68" fontSize="18" textAnchor="middle" fontFamily="Manrope, sans-serif" letterSpacing="4">HAULY</text>
      <text x="260" y="357" fill={product.ink} fillOpacity=".42" fontSize="8" textAnchor="middle" fontFamily="DM Mono, monospace" letterSpacing="2">NAIROBI / EST. 2018</text>
      <path d="M181 468c52 11 111 10 158 0" fill="none" stroke={product.ink} strokeOpacity=".1" strokeWidth="2" filter={`url(#soft-${product.id})`} />
    </svg>
  );
}