// Génère les listes A4 imprimables (homme / femme) depuis src/data/products.js
import { pathToFileURL, fileURLToPath } from 'url';
import { writeFileSync, mkdirSync, copyFileSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { execFileSync } from 'child_process';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const { products, PRICING } = await import(pathToFileURL(join(ROOT, 'src/data/products.js')).href);

mkdirSync(ROOT + '/exports', { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function chips(p) {
  let out = '';
  if (p.nouveau) out += '<span class="chip new">Nouveau</span>';
  if (p.finDeCreation) out += '<span class="chip end">Fin de série</span>';
  if (p.gender === 'mixte') out += '<span class="chip mix">Mixte</span>';
  return out;
}

function row(p, { laitCorps }) {
  return `<tr${p.finDeCreation ? ' class="rowend"' : ''}>
    <td class="ref">${esc(p.ref)}</td>
    <td class="name">${esc(p.name)}${chips(p)}</td>
    <td class="fam">${esc(p.famille.toLowerCase())}</td>
    <td class="univ">${(p.correspondances || []).map(esc).join('&ensp;·&ensp;')}</td>
    <td class="check">${p.gelDouche ? '✓' : ''}</td>
    ${laitCorps ? `<td class="check">${p.laitCorps ? '✓' : ''}</td>` : ''}
  </tr>`;
}

function table(list, opts) {
  return `<table>
  <thead><tr>
    <th class="ref">Réf</th><th class="name">Parfum</th><th class="fam">Famille olfactive</th>
    <th class="univ">Univers olfactifs</th><th class="check">Gel douche</th>
    ${opts.laitCorps ? '<th class="check">Lait corps</th>' : ''}
  </tr></thead>
  <tbody>${list.map((p) => row(p, opts)).join('\n')}</tbody>
</table>`;
}

function pricingStrip(g) {
  const c = PRICING.classique, pr = PRICING.prestige;
  const box = (label, price, sub) =>
    `<div class="pbox"><div class="plabel">${label}</div><div class="pprice">${price}</div><div class="psub">${sub}</div></div>`;
  return `<div class="pricing">
    <div class="prow">
      <div class="prowtitle">Collection<br>Classique</div>
      ${box('Eau de parfum', c.parfum.price + '€', c.parfum.volume)}
      ${box('Recharge', c.recharge.price + '€', c.recharge.volume)}
      ${box('Vapo de sac', c.vapo.price + '€', c.vapo.volume)}
      ${box('Gel douche', '14–15€', '185 / 200ml')}
      ${g === 'femme' ? box('Lait corps', c.laitCorps.price + '€', c.laitCorps.volume) : ''}
    </div>
    <div class="prow">
      <div class="prowtitle">Collection<br>Prestige</div>
      ${box('Eau de parfum', pr.parfum.price + '€', pr.parfum.volume)}
      ${box('Recharge', pr.recharge.price + '€', pr.recharge.volume)}
      ${box('Vapo de sac', pr.vapo.price + '€', pr.vapo.volume)}
      ${box('Gel douche', pr.gelDouche.price + '€', pr.gelDouche.volume)}
      ${g === 'femme' ? box('Lait corps', pr.laitCorps.price + '€', pr.laitCorps.volume) : ''}
    </div>
  </div>`;
}

function page(g) {
  const title = g === 'femme' ? 'Femme' : 'Homme';
  const classique = products.filter((p) => p.gamme === 'classique' && (p.gender === g || p.gender === 'mixte'));
  const prestige = products.filter((p) => p.gamme === 'prestige' && (p.gender === g || p.gender === 'mixte'));
  const opts = { laitCorps: g === 'femme' };
  const accent = '#9a7b32';

  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<title>Parfums ${title} — La Parfumerie de Pauline</title>
<style>
  @page { size: A4 portrait; margin: 7mm 8mm 7mm; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Georgia, 'Times New Roman', serif; color: #1a1a1a; font-size: 8pt; }
  .head { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1.5pt solid ${accent}; padding-bottom: 4pt; margin-bottom: 6pt; }
  h1 { font-size: 15pt; font-weight: normal; letter-spacing: 0.5pt; }
  h1 em { color: ${accent}; }
  .sub { font-size: 8.5pt; color: #666; letter-spacing: 2pt; text-transform: uppercase; }
  .pricing { display: flex; flex-direction: column; gap: 3pt; margin-bottom: 6pt; }
  .prow { display: flex; gap: 4pt; align-items: stretch; }
  .prowtitle { width: 62pt; display: flex; align-items: center; font-size: 7.5pt; text-transform: uppercase; letter-spacing: 1pt; color: ${accent}; line-height: 1.25; }
  .pbox { flex: 1; border: 0.6pt solid #d8cba8; border-radius: 3pt; text-align: center; padding: 2pt 2pt; background: #faf7f0; }
  .plabel { font-size: 6.3pt; text-transform: uppercase; letter-spacing: 0.6pt; color: #777; }
  .pprice { font-size: 10.5pt; color: ${accent}; font-weight: bold; }
  .psub { font-size: 6.3pt; color: #999; }
  h2 { font-size: 9.5pt; font-weight: normal; text-transform: uppercase; letter-spacing: 2.5pt; color: ${accent}; margin: 6pt 0 3pt; }
  h2:first-of-type { margin-top: 0; }
  table { width: 100%; border-collapse: collapse; }
  thead { display: table-header-group; }
  th { font-size: 6.4pt; text-transform: uppercase; letter-spacing: 0.7pt; color: #888; font-weight: normal; text-align: left; border-bottom: 0.8pt solid ${accent}; padding: 1.4pt 3pt; }
  td { padding: 1.1pt 3pt; border-bottom: 0.4pt solid #e4ddcc; vertical-align: middle; }
  tr { page-break-inside: avoid; }
  td.ref { width: 26pt; color: ${accent}; font-size: 7.5pt; white-space: nowrap; }
  td.name { font-weight: bold; font-size: 7.7pt; white-space: nowrap; }
  td.fam { font-size: 7pt; font-style: italic; color: #555; white-space: nowrap; text-transform: capitalize; }
  td.univ { font-size: 6.5pt; color: #444; line-height: 1.1; }
  th.check, td.check { width: 30pt; text-align: center; }
  td.check { color: ${accent}; font-size: 8pt; }
  .chip { display: inline-block; font-size: 5.6pt; text-transform: uppercase; letter-spacing: 0.5pt; border-radius: 5pt; padding: 0.5pt 3.5pt; margin-left: 3pt; vertical-align: 1pt; font-weight: normal; font-family: Arial, sans-serif; }
  .chip.new { background: #e8f5ec; color: #1e7a3c; border: 0.5pt solid #9fd4af; }
  .chip.end { background: #fdeeee; color: #b03030; border: 0.5pt solid #e5b5b5; }
  .chip.mix { background: #f1eee6; color: #776b4e; border: 0.5pt solid #d5cbb2; }
  .footer { page-break-inside: avoid; }
  .legend { margin-top: 4pt; font-size: 6.5pt; color: #888; }
  .disclaimer { margin-top: 2.5pt; font-size: 5.6pt; color: #aaa; line-height: 1.3; }
  .contact { margin-top: 4pt; font-size: 7.5pt; color: #555; border-top: 0.6pt solid #d8cba8; padding-top: 3pt; text-align: center; letter-spacing: 0.5pt; }
  .contact b { color: ${accent}; }
</style></head><body>

<div class="head">
  <h1>La Parfumerie <em>de Pauline</em></h1>
  <div class="sub">Collection ${title} — Août 2026</div>
</div>

${pricingStrip(g)}

<h2>Collection Classique — ${classique.length} références</h2>
${table(classique, opts)}

<h2>Collection Prestige — ${prestige.length} références</h2>
${table(prestige, opts)}

<div class="footer">
<div class="legend">✓ = disponible en gel douche${g === 'femme' ? ' / lait corps' : ''} parfumé · « Fin de série » : disponible jusqu'à épuisement des stocks.</div>
<div class="disclaimer">Les références présentées correspondent à des créations originales s'inscrivant dans différents univers olfactifs du marché, sans constituer de copie, imitation ou correspondance avec des marques existantes. Les noms de parfums et marques cités appartiennent à leurs propriétaires respectifs et ne sont mentionnés qu'à titre de repère olfactif.</div>
<div class="contact"><b>Pauline</b> · 06 33 07 11 40 · hararipauline@yahoo.fr</div>
</div>

</body></html>`;
}

const EDGE_PATHS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const edge = EDGE_PATHS.find(existsSync);
mkdirSync(join(ROOT, 'public/pdf'), { recursive: true });

for (const g of ['homme', 'femme']) {
  const html = join(ROOT, 'exports', `parfums-${g}-082026.html`);
  writeFileSync(html, page(g), 'utf8');
  console.log('OK', html);

  const pdfName = `Parfums-${g.charAt(0).toUpperCase() + g.slice(1)}-2026.pdf`;
  const pdfPublic = join(ROOT, 'public/pdf', pdfName);
  if (edge) {
    execFileSync(edge, [
      '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPublic}`, pathToFileURL(html).href,
    ]);
    copyFileSync(pdfPublic, join(ROOT, 'exports', pdfName));
    console.log('OK', pdfPublic, '(+ copie dans exports/)');
  } else {
    console.log('Edge introuvable : imprimer', html, 'en PDF manuellement vers public/pdf/' + pdfName);
  }
}
if (edge) console.log("Penser à incrémenter VERSION dans src/components/PdfPage.jsx (cache navigateur).");
