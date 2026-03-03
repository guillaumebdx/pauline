import parfumImg from '../assets/parfum.png';

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${8 + Math.random() * 84}%`,
  size: 2 + Math.random() * 3,
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 6,
  opacity: 0.15 + Math.random() * 0.35,
}));

export default function Header() {
  return (
    <header className="relative overflow-hidden min-h-[85vh] md:min-h-[90vh] flex items-center justify-center">
      {/* Background glow layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] hero-glow-pulse"
          style={{ background: 'radial-gradient(circle, rgba(198,167,94,0.08) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] hero-glow-pulse-slow"
          style={{ background: 'radial-gradient(circle, rgba(231,201,143,0.06) 0%, transparent 65%)' }}
        />
      </div>

      {/* Gold floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full hero-particle"
            style={{
              left: p.left,
              bottom: '-5%',
              width: p.size,
              height: p.size,
              background: `radial-gradient(circle, rgba(198,167,94,${p.opacity}), transparent)`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center">
        {/* Title */}
        <div className="hero-fade-in">
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-medium leading-[0.85] mb-1 text-[#F4F1EA]">
            La Parfumerie
          </h1>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl italic text-[#C6A75E] font-light mb-8 md:mb-10">
            de Pauline
          </h1>
        </div>

        {/* Bottle image */}
        <div className="hero-fade-in-delay-1 mb-8 md:mb-10">
          <div className="relative mx-auto w-48 sm:w-56 md:w-72 hero-float">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 md:w-56 h-6 bg-[#C6A75E]/20 rounded-full blur-xl" />
            <img
              src={parfumImg}
              alt="Parfum"
              className="relative w-full h-auto drop-shadow-[0_20px_60px_rgba(198,167,94,0.3)]"
              style={{ mixBlendMode: 'lighten' }}
            />
          </div>
        </div>

        {/* Tagline */}
        <div className="hero-fade-in-delay-2">
          <p className="text-[#B8B4AA] text-base md:text-xl font-light max-w-md mx-auto leading-relaxed mb-6">
            Créations inspirées des grandes maisons françaises.
          </p>

          <div className="flex flex-col items-center gap-2 hero-fade-in-delay-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C6A75E]/30">Découvrir</span>
            <div className="w-px h-8 bg-gradient-to-b from-[#C6A75E]/40 to-transparent hero-scroll-line" />
          </div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A75E]/20 to-transparent" />
    </header>
  );
}
