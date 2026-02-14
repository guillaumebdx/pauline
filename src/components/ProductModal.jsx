import { X, Phone, MessageCircle } from 'lucide-react';
import { PRICING } from '../data/products';

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  const pricing = PRICING[product.gamme];
  const isPrestige = product.gamme === 'prestige';
  const genderLabel = { femme: 'Femme', homme: 'Homme', mixte: 'Mixte' }[product.gender];

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div
        className="relative z-10 w-full max-w-lg bg-[#17171A] rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col border border-[#C6A75E]/10"
        style={{ maxHeight: '88vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 md:hidden shrink-0">
          <div className="w-12 h-1.5 rounded-full bg-[#C6A75E]/20" />
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-[#F4F1EA]/5 hover:bg-[#F4F1EA]/10 transition-colors"
        >
          <X className="w-5 h-5 text-[#B8B4AA]" />
        </button>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 overscroll-contain">
          <div className="px-6 pt-6 pb-5">
            {/* Meta */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs tracking-[0.2em] text-[#C6A75E]/60">
                N°{product.ref}
              </span>
              <span className="text-xs text-[#B8B4AA]/30">·</span>
              <span className="text-xs text-[#B8B4AA]/50">{genderLabel}</span>
              {isPrestige && (
                <span className="px-3 py-1 bg-[#C6A75E]/15 text-[#E7C98F] text-[10px] font-semibold uppercase tracking-widest rounded-full">
                  Prestige
                </span>
              )}
            </div>

            {/* Name */}
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#F4F1EA] uppercase leading-tight tracking-wide mb-2">
              {product.name}
            </h2>
            <p className="text-sm tracking-[0.15em] uppercase text-[#B8B4AA]/50 mb-4">
              {product.facettes?.join(' · ') || product.famille}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {product.finDeCreation && (
                <span className="px-3 py-1.5 bg-red-500/10 text-red-400 text-xs font-medium rounded-full">
                  Dernières pièces
                </span>
              )}
              {product.nouveau && (
                <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-full">
                  Nouveau
                </span>
              )}
              {product.gelDouche && (
                <span className="px-3 py-1.5 border border-[#C6A75E]/15 text-[#B8B4AA]/60 text-xs rounded-full">
                  Gel douche disponible
                </span>
              )}
              {product.laitCorps && (
                <span className="px-3 py-1.5 border border-[#C6A75E]/15 text-[#B8B4AA]/60 text-xs rounded-full">
                  Lait corps disponible
                </span>
              )}
            </div>
          </div>

          <div className="h-px bg-[#C6A75E]/10 mx-6" />

          <div className="px-6 py-5 space-y-6">
            {/* Inspiration */}
            <div>
              <p className="text-xs italic text-[#B8B4AA]/40 mb-1">Inspiré de</p>
              <p className="font-display text-2xl md:text-3xl italic text-[#F4F1EA] font-medium">{product.inspiration}</p>
            </div>

            {/* Correspondances */}
            {product.correspondances?.length > 0 && (
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#C6A75E]/50 mb-3">
                  Correspondances olfactives
                </p>
                <ul className="space-y-2">
                  {product.correspondances.map((c, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#B8B4AA] leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C6A75E]/40 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Facettes */}
            {product.facettes?.length > 0 && (
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#C6A75E]/50 mb-3">Facettes</p>
                <div className="flex flex-wrap gap-2">
                  {product.facettes.map((f, i) => (
                    <span key={i} className="px-3.5 py-1.5 border border-[#C6A75E]/15 text-[#B8B4AA] text-sm rounded-full">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Pricing */}
            <div>
              <p className="text-xs tracking-[0.15em] uppercase text-[#C6A75E]/50 mb-3">Tarifs</p>
              <div className="grid grid-cols-3 gap-2.5">
                <PriceBox label="Parfum" price={`${pricing.parfum.price}€`} sub={pricing.parfum.volume} />
                <PriceBox label="Recharge" price={`${pricing.recharge.price}€`} sub={pricing.recharge.volume} />
                <PriceBox label="Vapo sac" price={`${pricing.vapo.price}€`} sub={pricing.vapo.volume} />
              </div>
              {(product.gelDouche || product.laitCorps) && (
                <div className="grid grid-cols-2 gap-2.5 mt-2.5">
                  {product.gelDouche && (
                    <PriceBox
                      label="Gel douche"
                      price={typeof pricing.gelDouche.price === 'number' ? `${pricing.gelDouche.price}€` : pricing.gelDouche.price}
                      sub={pricing.gelDouche.volume}
                    />
                  )}
                  {product.laitCorps && (
                    <PriceBox label="Lait corps" price={`${pricing.laitCorps.price}€`} sub={pricing.laitCorps.volume} />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky CTA */}
        <div className="shrink-0 px-6 py-5 border-t border-[#C6A75E]/10 bg-[#17171A] rounded-b-3xl">
          <div className="flex gap-3">
            <a
              href="tel:0633071140"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#C6A75E] text-[#0F0F10] rounded-xl text-sm font-semibold hover:bg-[#E7C98F] transition-colors"
            >
              <Phone className="w-4 h-4" />
              Appeler
            </a>
            <a
              href={`https://wa.me/33633071140?text=Bonjour, je suis intéressé(e) par le parfum ${product.ref} - ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 border border-[#C6A75E]/30 text-[#C6A75E] rounded-xl text-sm font-semibold hover:bg-[#C6A75E]/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function PriceBox({ label, price, sub }) {
  return (
    <div className="bg-[#0F0F10] rounded-xl p-3 text-center border border-[#C6A75E]/8">
      <div className="text-[10px] uppercase tracking-wider text-[#B8B4AA]/40 mb-0.5">{label}</div>
      <div className="font-display text-xl font-semibold text-[#C6A75E]">{price}</div>
      <div className="text-xs text-[#B8B4AA]/40">{sub}</div>
    </div>
  );
}
