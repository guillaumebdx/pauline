import { Download, ArrowLeft, FileText } from 'lucide-react';

// Version des documents — à incrémenter à chaque régénération des PDFs
// pour contourner le cache navigateur (sert de query string sur les liens).
const VERSION = '082026';

const DOCS = [
  {
    label: 'Collection Femme',
    detail: '83 références · 2 pages A4',
    file: '/pdf/Parfums-Femme-2026.pdf',
  },
  {
    label: 'Collection Homme',
    detail: '44 références · 1 page A4',
    file: '/pdf/Parfums-Homme-2026.pdf',
  },
];

export default function PdfPage() {
  return (
    <div className="min-h-screen bg-[#0F0F10] px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#C6A75E]/60 hover:text-[#E7C98F] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour au site
        </a>

        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.4em] uppercase text-[#C6A75E]/40 font-light mb-4">
            Documents internes — Août 2026
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-[#F4F1EA] mb-1">
            Listes imprimables
          </h1>
          <h1 className="font-display text-3xl md:text-4xl italic text-[#C6A75E] font-light">
            tarifs &amp; univers olfactifs
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DOCS.map((doc) => {
            const url = `${doc.file}?v=${VERSION}`;
            return (
              <div
                key={doc.file}
                className="bg-[#17171A] rounded-3xl border border-[#C6A75E]/10 overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b border-[#C6A75E]/10">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#C6A75E]/60" />
                    <div>
                      <p className="font-display text-2xl font-semibold text-[#F4F1EA]">
                        {doc.label}
                      </p>
                      <p className="text-xs text-[#B8B4AA]/40">{doc.detail}</p>
                    </div>
                  </div>
                  <a
                    href={url}
                    download
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#C6A75E] text-[#0F0F10] rounded-xl text-sm font-semibold hover:bg-[#E7C98F] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Télécharger
                  </a>
                </div>
                <iframe
                  src={url}
                  title={doc.label}
                  className="w-full h-[70vh] min-h-[480px] bg-white"
                />
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#B8B4AA]/30 mt-10">
          Si l'aperçu ne s'affiche pas (mobile), utilisez le bouton Télécharger.
        </p>
      </div>
    </div>
  );
}
