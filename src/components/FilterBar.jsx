import { ChevronDown } from 'lucide-react';

const GENDER_OPTIONS = [
  { value: 'all', label: 'Tous' },
  { value: 'femme', label: 'Femme' },
  { value: 'homme', label: 'Homme' },
  { value: 'mixte', label: 'Mixte' },
];

const GAMME_OPTIONS = [
  { value: 'all', label: 'Toutes' },
  { value: 'classique', label: 'Classique' },
  { value: 'prestige', label: 'Prestige' },
];

function Pill({ active, onClick, children }) {
  const base = "px-6 py-2.5 rounded-full text-base tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer";
  if (active) {
    return (
      <button onClick={onClick} className={`${base} bg-[#C6A75E] text-[#0F0F10] font-semibold`}>
        {children}
      </button>
    );
  }
  return (
    <button onClick={onClick} className={`${base} text-[#B8B4AA] border border-[#C6A75E]/25 hover:border-[#C6A75E]/60 hover:text-[#E7C98F]`}>
      {children}
    </button>
  );
}

export default function FilterBar({
  gender,
  onGenderChange,
  gamme,
  onGammeChange,
  familleOptions,
  famille,
  onFamilleChange,
  resultCount,
}) {
  return (
    <div className="space-y-5">
      {/* Gender row */}
      <div className="flex gap-3 flex-wrap">
        {GENDER_OPTIONS.map((opt) => (
          <Pill key={opt.value} active={gender === opt.value} onClick={() => onGenderChange(opt.value)}>
            {opt.label}
          </Pill>
        ))}
      </div>

      {/* Gamme + Famille row */}
      <div className="flex flex-wrap items-center gap-3">
        {GAMME_OPTIONS.map((opt) => (
          <Pill key={opt.value} active={gamme === opt.value} onClick={() => onGammeChange(opt.value)}>
            {opt.label}
          </Pill>
        ))}

        {familleOptions.length > 0 && (
          <div className="relative">
            <select
              value={famille}
              onChange={(e) => onFamilleChange(e.target.value)}
              className="px-6 py-2.5 pr-11 bg-transparent border border-[#C6A75E]/25 rounded-full text-base text-[#B8B4AA] hover:border-[#C6A75E]/60 focus:border-[#C6A75E]/60 transition-colors appearance-none cursor-pointer"
            >
              <option value="all">Famille olfactive</option>
              {familleOptions.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C6A75E]/50 pointer-events-none" />
          </div>
        )}
      </div>

      {/* Result count — separate line */}
      <p className="text-sm text-[#C6A75E]/60 font-light">
        {resultCount} parfum{resultCount > 1 ? 's' : ''} trouvé{resultCount > 1 ? 's' : ''}
      </p>
    </div>
  );
}
