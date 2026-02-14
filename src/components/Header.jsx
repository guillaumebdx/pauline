export default function Header() {
  return (
    <header className="relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#C6A75E]/[0.04] rounded-full blur-[120px]" />
      </div>

      <div className="relative px-6 pt-16 pb-12 md:pt-24 md:pb-16 text-center max-w-2xl mx-auto">
        <p className="text-xs tracking-[0.4em] uppercase text-[#C6A75E]/50 font-light mb-8">
          Exhalessence
        </p>

        <h1 className="font-display text-6xl md:text-8xl font-medium leading-[0.9] mb-2 text-[#F4F1EA]">
          La Parfumerie
        </h1>
        <h1 className="font-display text-5xl md:text-7xl italic text-[#C6A75E] font-light mb-8">
          de Pauline
        </h1>

        <p className="text-[#B8B4AA] text-base md:text-lg font-light max-w-md mx-auto leading-relaxed mb-12">
          Créations inspirées des grandes maisons françaises.
        </p>

        <div className="inline-flex items-center gap-8 border border-[#C6A75E]/15 rounded-2xl px-10 py-5">
          <div className="text-center">
            <div className="text-[#C6A75E] text-xl font-display font-semibold">75ml</div>
            <div className="text-xs text-[#B8B4AA]/50 mt-1">dès 29€</div>
          </div>
          <div className="w-px h-10 bg-[#C6A75E]/15" />
          <div className="text-center">
            <div className="text-[#C6A75E] text-xl font-display font-semibold">125ml</div>
            <div className="text-xs text-[#B8B4AA]/50 mt-1">recharge 30€</div>
          </div>
          <div className="w-px h-10 bg-[#C6A75E]/15" />
          <div className="text-center">
            <div className="text-[#C6A75E] text-xl font-display font-semibold">8ml</div>
            <div className="text-xs text-[#B8B4AA]/50 mt-1">vapo 12€</div>
          </div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C6A75E]/20 to-transparent" />
    </header>
  );
}
