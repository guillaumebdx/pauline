export default function Header() {
  return (
    <header className="relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#C6A75E]/[0.04] rounded-full blur-[120px]" />
      </div>

      <div className="relative px-6 pt-16 pb-12 md:pt-24 md:pb-16 text-center max-w-2xl mx-auto">
        <h1 className="font-display text-6xl md:text-8xl font-medium leading-[0.9] mb-2 text-[#F4F1EA]">
          La Parfumerie
        </h1>
        <h1 className="font-display text-5xl md:text-7xl italic text-[#C6A75E] font-light mb-8">
          de Pauline
        </h1>

        <p className="text-[#B8B4AA] text-base md:text-lg font-light max-w-md mx-auto leading-relaxed">
          Créations inspirées des grandes maisons françaises.
        </p>
      </div>

      {/* Bottom separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C6A75E]/20 to-transparent" />
    </header>
  );
}
