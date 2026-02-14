import { Phone, Mail, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="relative px-6 py-24">
      {/* Subtle glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#C6A75E]/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-md mx-auto text-center">
        <div className="h-px bg-gradient-to-r from-transparent via-[#C6A75E]/20 to-transparent mb-16" />

        <p className="text-xs tracking-[0.4em] uppercase text-[#C6A75E]/40 font-light mb-6">
          Contact
        </p>
        <h2 className="font-display text-5xl md:text-6xl font-medium text-[#F4F1EA] mb-2">
          Contactez
        </h2>
        <h2 className="font-display text-4xl md:text-5xl italic text-[#C6A75E] font-light mb-4">
          Pauline
        </h2>
        <p className="text-base text-[#B8B4AA]/50 font-light mb-12 max-w-xs mx-auto">
          Pour commander ou pour toute question sur nos créations.
        </p>

        <div className="space-y-3">
          <a
            href="tel:0633071140"
            className="flex items-center justify-center gap-3 w-full py-4 bg-[#C6A75E] text-[#0F0F10] rounded-2xl font-semibold text-base hover:bg-[#E7C98F] transition-colors"
          >
            <Phone className="w-5 h-5" />
            06 33 07 11 40
          </a>

          <a
            href="https://wa.me/33633071140"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-4 border border-[#C6A75E]/30 text-[#C6A75E] rounded-2xl font-semibold text-base hover:bg-[#C6A75E]/10 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>

          <a
            href="mailto:hararipauline@yahoo.fr"
            className="flex items-center justify-center gap-3 w-full py-4 border border-[#C6A75E]/15 text-[#B8B4AA]/60 rounded-2xl font-medium text-sm hover:border-[#C6A75E]/30 hover:text-[#B8B4AA] transition-colors"
          >
            <Mail className="w-5 h-5" />
            hararipauline@yahoo.fr
          </a>
        </div>
      </div>
    </section>
  );
}
