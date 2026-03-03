import { PRICING } from '../data/products';

const PRESTIGE_PARTICLES = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  left: `${10 + Math.random() * 80}%`,
  size: 1.5 + Math.random() * 2,
  delay: Math.random() * 6,
  duration: 4 + Math.random() * 4,
  opacity: 0.2 + Math.random() * 0.3,
}));

export default function ProductCard({ product, onClick, index = 0 }) {
  const pricing = PRICING[product.gamme];
  const isPrestige = product.gamme === 'prestige';

  const facettesStr = product.facettes?.join(' · ') || product.famille;

  return (
    <button
      onClick={() => onClick(product)}
      className="card-shine w-full text-left group animate-fade-in-up rounded-2xl"
      style={{ animationDelay: `${Math.min(index * 60, 600)}ms` }}
    >
      <div className="relative bg-[#17171A] rounded-2xl p-6 md:p-7 border border-transparent hover:border-[#C6A75E]/20 transition-all duration-500 group-hover:shadow-[0_8px_40px_-12px_rgba(198,167,94,0.15)]">

        {/* Prestige floating particles */}
        {isPrestige && PRESTIGE_PARTICLES.map((p) => (
          <div
            key={p.id}
            className="prestige-particle"
            style={{
              left: p.left,
              bottom: '10%',
              width: p.size,
              height: p.size,
              background: `radial-gradient(circle, rgba(198,167,94,${p.opacity}), transparent)`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}

        {/* Badges top-right */}
        <div className="flex items-center gap-2 mb-5">
          {isPrestige && (
            <span className="px-3 py-1 bg-[#C6A75E]/15 text-[#E7C98F] text-[10px] font-semibold uppercase tracking-widest rounded-full">
              Prestige
            </span>
          )}
          {product.nouveau && (
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold uppercase tracking-widest rounded-full">
              Nouveau
            </span>
          )}
          {product.finDeCreation && (
            <span className="px-3 py-1 bg-red-500/10 text-red-400 text-[10px] font-semibold uppercase tracking-widest rounded-full">
              Fin de série
            </span>
          )}
        </div>

        {/* Ref */}
        <p className="text-xs tracking-[0.2em] text-[#C6A75E]/60 mb-3">
          N°{product.ref}
        </p>

        {/* Name — uppercase serif */}
        <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#F4F1EA] uppercase leading-tight tracking-wide group-hover:text-[#E7C98F] transition-colors duration-300 mb-2">
          {product.name}
        </h3>

        {/* Facettes — small caps style */}
        <p className="text-xs tracking-[0.15em] uppercase text-[#B8B4AA]/60 mb-6">
          {facettesStr}
        </p>

        {/* Inspiration — italic, discret */}
        <div className="mb-6">
          <p className="text-xs italic text-[#B8B4AA]/40 mb-1">Inspiré de</p>
          <p className="font-display text-lg md:text-xl italic text-[#F4F1EA]/80 font-medium">
            {product.inspiration}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-5">
          <span className="font-display text-3xl font-semibold text-[#C6A75E]">
            {pricing.parfum.price}€
          </span>
          <span className="text-sm text-[#B8B4AA]/40">— {pricing.parfum.volume}</span>
        </div>

        {/* Extras */}
        {(product.gelDouche || product.laitCorps) && (
          <div className="flex gap-2 mb-5">
            {product.gelDouche && (
              <span className="px-3 py-1 rounded-full border border-[#C6A75E]/15 text-[#B8B4AA]/60 text-[11px]">
                Gel douche
              </span>
            )}
            {product.laitCorps && (
              <span className="px-3 py-1 rounded-full border border-[#C6A75E]/15 text-[#B8B4AA]/60 text-[11px]">
                Lait corps
              </span>
            )}
          </div>
        )}

        {/* CTA line — thin gold border */}
        <div className="pt-4 border-t border-[#C6A75E]/10">
          <span className="text-xs tracking-[0.2em] uppercase text-[#C6A75E]/50 group-hover:text-[#E7C98F] transition-colors duration-300">
            Voir les détails →
          </span>
        </div>
      </div>
    </button>
  );
}
