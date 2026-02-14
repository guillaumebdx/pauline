import { X } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Rechercher un parfum, une marque, une note..."
        className="w-full px-7 py-5 bg-[#17171A] rounded-2xl text-base text-[#F4F1EA] placeholder:text-[#B8B4AA]/40 border border-[#C6A75E]/15 focus:border-[#C6A75E]/40 transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-[#C6A75E]/10 hover:bg-[#C6A75E]/20 transition-colors"
        >
          <X className="w-4 h-4 text-[#C6A75E]" />
        </button>
      )}
    </div>
  );
}
