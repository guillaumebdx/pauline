import { AUTRES_PRODUITS } from '../data/products';

export default function AutresProduits() {
  return (
    <section className="relative px-6 pb-8">
      <div className="max-w-3xl mx-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-[#C6A75E]/20 to-transparent mb-14" />

        <p className="text-xs tracking-[0.4em] uppercase text-[#C6A75E]/40 font-light mb-3 text-center">
          Parfumez votre intérieur
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-medium text-[#F4F1EA] mb-10 text-center">
          Autres <span className="italic text-[#C6A75E] font-light">créations</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {AUTRES_PRODUITS.map((p) => (
            <div
              key={`${p.name}-${p.volume}`}
              className="bg-[#17171A] rounded-2xl p-5 text-center border border-transparent hover:border-[#C6A75E]/20 transition-colors"
            >
              <p className="text-sm text-[#F4F1EA] font-medium mb-1">{p.name}</p>
              <p className="font-display text-2xl font-semibold text-[#C6A75E]">
                {String(p.price).replace('.', ',')}€
              </p>
              {p.volume && <p className="text-xs text-[#B8B4AA]/40">{p.volume}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
