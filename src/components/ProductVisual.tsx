import {useState} from 'react';
import type {ShopProduct} from '../data/shopData';

interface ProductVisualProps {
  product: ShopProduct;
  className?: string;
}

export function ProductVisual({product, className = ''}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.visualType === 'photo' && product.image && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#E8DDD0]/50 ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F8F5F0] via-[#EFE7DC] to-[#E8DDD0] ${className}`}
    >
      {/* Subtle architectural travertine plinth */}
      <div className="absolute bottom-6 inset-x-10 h-5 rounded-sm bg-[#DFD2C3]/80 shadow-inner" />
      <svg
        viewBox="0 0 240 240"
        className="relative z-10 w-4/5 h-4/5 transition-transform duration-500 ease-out group-hover:-translate-y-1"
        aria-label={product.name}
        role="img"
      >
        <defs>
          <linearGradient id={`glass-${product.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#E8DDD0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#D9BDB7" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id={`espresso-${product.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B312C" />
            <stop offset="40%" stopColor="#29221F" />
            <stop offset="100%" stopColor="#1E1815" />
          </linearGradient>
          <linearGradient id={`gold-${product.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#CBB28A" />
            <stop offset="50%" stopColor="#B69A70" />
            <stop offset="100%" stopColor="#947B54" />
          </linearGradient>
          <linearGradient id={`amber-${product.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C49A62" />
            <stop offset="50%" stopColor="#9E6E38" />
            <stop offset="100%" stopColor="#5C3D1E" />
          </linearGradient>
          <linearGradient id={`rose-${product.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EBD7D3" />
            <stop offset="60%" stopColor="#D9BDB7" />
            <stop offset="100%" stopColor="#BA9790" />
          </linearGradient>
        </defs>

        {product.vesselStyle === 'frosted-bottle' && (
          <g>
            <ellipse cx="120" cy="202" rx="44" ry="8" fill="#29221F" fillOpacity="0.12" />
            <rect x="103" y="42" width="34" height="18" rx="3" fill={`url(#gold-${product.id})`} />
            <rect x="108" y="60" width="24" height="10" fill="#D5C7B8" />
            <path
              d="M84 86 C84 74 96 68 120 68 C144 68 156 74 156 86 L156 190 C156 198 148 202 120 202 C92 202 84 198 84 190 Z"
              fill={`url(#glass-${product.id})`}
              stroke="#D0C2B2"
              strokeWidth="1"
            />
            <rect x="92" y="102" width="56" height="68" rx="2" fill="#FFFFFF" fillOpacity="0.88" />
            <text x="120" y="124" textAnchor="middle" fill="#29221F" fontSize="8" fontFamily="serif" letterSpacing="2">
              ÉLORA
            </text>
            <line x1="104" y1="132" x2="136" y2="132" stroke="#B69A70" strokeWidth="0.8" />
            <text x="120" y="146" textAnchor="middle" fill="#29221F" fontSize="6.5" letterSpacing="1">
              {product.category.toUpperCase()}
            </text>
            <text x="120" y="159" textAnchor="middle" fill="#7D6F68" fontSize="5.5">
              {product.brand}
            </text>
          </g>
        )}

        {product.vesselStyle === 'espresso-pump' && (
          <g>
            <ellipse cx="120" cy="204" rx="44" ry="8" fill="#29221F" fillOpacity="0.16" />
            <path d="M120 34 L120 56 M100 38 L142 36 L142 42 L116 44" stroke="#29221F" strokeWidth="5" strokeLinecap="round" fill="none" />
            <rect x="106" y="54" width="28" height="14" rx="2" fill={`url(#gold-${product.id})`} />
            <path
              d="M84 88 C84 74 98 68 120 68 C142 68 156 74 156 88 L156 192 C156 200 148 204 120 204 C92 204 84 200 84 192 Z"
              fill={`url(#espresso-${product.id})`}
            />
            <rect x="92" y="104" width="56" height="68" rx="2" fill="#F8F5F0" />
            <text x="120" y="125" textAnchor="middle" fill="#29221F" fontSize="8" fontFamily="serif" letterSpacing="2">
              ÉLORA
            </text>
            <line x1="104" y1="133" x2="136" y2="133" stroke="#B69A70" strokeWidth="0.8" />
            <text x="120" y="147" textAnchor="middle" fill="#29221F" fontSize="6.2" letterSpacing="0.8">
              {product.productType.toUpperCase()}
            </text>
            <text x="120" y="160" textAnchor="middle" fill="#7D6F68" fontSize="5.5">
              {product.brand}
            </text>
          </g>
        )}

        {product.vesselStyle === 'ceramic-jar' && (
          <g>
            <ellipse cx="120" cy="196" rx="58" ry="10" fill="#29221F" fillOpacity="0.12" />
            <rect x="66" y="104" width="108" height="22" rx="4" fill={`url(#gold-${product.id})`} />
            <rect x="68" y="126" width="104" height="66" rx="10" fill="#F8F5F0" stroke="#D5C7B8" strokeWidth="1" />
            <rect x="82" y="140" width="76" height="38" rx="2" fill="#FFFFFF" />
            <text x="120" y="155" textAnchor="middle" fill="#29221F" fontSize="8" fontFamily="serif" letterSpacing="2">
              {product.brand.toUpperCase()}
            </text>
            <text x="120" y="168" textAnchor="middle" fill="#7D6F68" fontSize="6" letterSpacing="1">
              {product.category.toUpperCase()}
            </text>
          </g>
        )}

        {product.vesselStyle === 'amber-dropper' && (
          <g>
            <ellipse cx="120" cy="202" rx="40" ry="8" fill="#29221F" fillOpacity="0.15" />
            <path d="M111 40 C111 28 129 28 129 40 L131 58 L109 58 Z" fill="#29221F" />
            <rect x="104" y="56" width="32" height="14" rx="2" fill={`url(#gold-${product.id})`} />
            <path
              d="M88 92 C88 78 100 70 120 70 C140 70 152 78 152 92 L152 190 C152 198 144 202 120 202 C96 202 88 198 88 190 Z"
              fill={`url(#amber-${product.id})`}
            />
            <rect x="92" y="110" width="56" height="62" rx="2" fill="#F8F5F0" />
            <text x="120" y="130" textAnchor="middle" fill="#B69A70" fontSize="7.5" fontFamily="serif" letterSpacing="1.8">
              BOTANICA
            </text>
            <text x="120" y="144" textAnchor="middle" fill="#29221F" fontSize="6">
              ELIXIR SERUM
            </text>
            <text x="120" y="158" textAnchor="middle" fill="#7D6F68" fontSize="5.2">
              {product.brand}
            </text>
          </g>
        )}

        {product.vesselStyle === 'rose-mist' && (
          <g>
            <ellipse cx="120" cy="202" rx="42" ry="8" fill="#29221F" fillOpacity="0.12" />
            <rect x="104" y="42" width="32" height="32" rx="3" fill={`url(#gold-${product.id})`} />
            <path
              d="M84 94 C84 78 98 72 120 72 C142 72 156 78 156 94 L156 190 C156 198 148 202 120 202 C92 202 84 198 84 190 Z"
              fill={`url(#rose-${product.id})`}
            />
            <rect x="92" y="108" width="56" height="64" rx="2" fill="#F8F5F0" />
            <text x="120" y="128" textAnchor="middle" fill="#29221F" fontSize="7.5" fontFamily="serif" letterSpacing="1.6">
              VESPERA
            </text>
            <text x="120" y="143" textAnchor="middle" fill="#6F5E57" fontSize="6">
              ROSE &amp; ALGAE
            </text>
            <text x="120" y="156" textAnchor="middle" fill="#7D6F68" fontSize="5.2">
              FACIAL MIST
            </text>
          </g>
        )}

        {product.vesselStyle === 'gold-brush' && (
          <g>
            <ellipse cx="120" cy="196" rx="58" ry="8" fill="#29221F" fillOpacity="0.12" />
            {/* Acetate Wide-Tooth Comb */}
            <rect x="64" y="96" width="112" height="18" rx="6" fill="#29221F" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <rect
                key={i}
                x={72 + i * 10}
                y="112"
                width="4"
                height="42"
                rx="2"
                fill="#B69A70"
              />
            ))}
            {/* Silk Scrunchie ring */}
            <circle cx="152" cy="164" r="24" fill="none" stroke="#D9BDB7" strokeWidth="14" />
            <circle cx="152" cy="164" r="14" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.6" />
          </g>
        )}

        {product.vesselStyle === 'coffret-box' && (
          <g>
            <ellipse cx="120" cy="198" rx="66" ry="10" fill="#29221F" fillOpacity="0.14" />
            <rect x="52" y="84" width="136" height="106" rx="4" fill="#F8F5F0" stroke="#D5C7B8" strokeWidth="1.2" />
            <rect x="48" y="72" width="144" height="22" rx="3" fill="#E8DDD0" stroke="#D5C7B8" strokeWidth="1" />
            <line x1="120" y1="72" x2="120" y2="190" stroke={`url(#gold-${product.id})`} strokeWidth="4" />
            <rect x="82" y="114" width="76" height="44" rx="2" fill="#FFFFFF" stroke="#E8DDD0" strokeWidth="1" />
            <text x="120" y="133" textAnchor="middle" fill="#29221F" fontSize="8" fontFamily="serif" letterSpacing="2">
              ÉLORA
            </text>
            <text x="120" y="147" textAnchor="middle" fill="#B69A70" fontSize="5.8" letterSpacing="1.4">
              RITUAL COFFRET
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
