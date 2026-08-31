// Vérification complète : products.js vs documents client 08/2026
// (listes des univers olfactifs femmes/hommes/prestige + plaquette tarifs).
// Les données EXPECTED ci-dessous sont retranscrites des PDFs source.
import { pathToFileURL, fileURLToPath } from 'url';
import { dirname, join } from 'path';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const { products, PRICING, AUTRES_PRODUITS } = await import(
  pathToFileURL(join(ROOT, 'src/data/products.js')).href
);

// [ref, nom PDF, famille (forme canonique retenue), gelDouche, laitCorps, finDeSerie]
const FEMME = [
  ['100', 'Douceur Précieuse', 'FLORAL FRUITÉE GOURMANDE', true, true, false],
  ['101', "Secret d'Orient", 'ORIENTALE VANILLÉE', true, true, false],
  ['102', 'Évasion Gourmande', 'ORIENTALE VANILLÉE', true, true, false],
  ['103', "Rêve d'été", 'FLORAL FRUITÉE', true, false, false],
  ['104', 'Lumière Sucrée', 'FLORAL FRUITÉE', true, false, false],
  ['105', 'Café Velours', 'ORIENTALE VANILLÉE', true, false, false],
  ['106', 'Velours Moderne', 'ORIENTALE FLORAL', true, false, false],
  ['107', 'Nuit de Vanille', 'FLORAL FRUITÉE GOURMANDE', true, false, false],
  ['108', 'Voile Poudré', 'FLORAL ALDÉHYDÉE', true, false, false],
  ['109', 'Jasmin Boisé', 'ORIENTALE BOISÉE', true, false, false],
  ['110', 'Aura Fruité', 'CHYPRÉE FRUITÉE', true, false, false],
  ['111', 'Voile Floral', 'ORIENTALE FLORAL', true, false, false],
  ['112', 'Délice de Vanille', 'ORIENTALE VANILLÉE', true, false, false],
  ['113', 'Coeur Fruité', 'FLORAL FRUITÉE', true, false, false],
  ['114', 'Douceur Cacao', 'FLORAL BOISÉE', true, false, false],
  ['115', 'Ambre Intemporel', 'ORIENTALE ÉPICÉE', false, false, false],
  ['116', 'Iris Cuiré', 'ORIENTALE ÉPICÉE', false, false, false],
  ['117', 'Santal Vanillé', 'ORIENTALE VANILLÉE', true, false, false],
  ['118', 'Coeur Brûlant', 'ORIENTALE VANILLÉE', false, false, false],
  ['119', 'Rose Velours', 'ORIENTALE FLORAL', true, false, false],
  ['120', "Chypré d'Été", 'CHYPRÉ FLORAL', true, false, false],
  ['121', 'Mimosa Soyeux', 'FLORAL', false, false, false],
  ['122', 'Magnolia Cristal', 'FLORAL', true, false, false],
  ['123', 'Pomme Caramélisée', 'FLORAL FRUITÉE', true, false, false],
  ['124', 'Violette Précieuse', 'FLORAL FRUITÉE', false, false, false],
  ['125', 'Ambre Épicé', 'ORIENTALE ÉPICÉE', false, false, false],
  ['126', 'Rose Sublime', 'FLORAL', false, false, false],
  ['127', "Vanille d'Orient", 'ORIENTALE FLORAL', false, false, false],
  ['128', 'Orchidée Safranée', 'ORIENTALE FLORAL', false, false, false],
  ['129', 'Epices Sensuelles', 'ORIENTALE FLORAL', false, false, false],
  ['130', 'Bohème Chic', 'ORIENTALE BOISÉE', false, false, false],
  ['131', 'Fleur Défendue', 'ORIENTALE FLORAL', false, false, false],
  ['132', 'Jasmin de Nuit', 'ORIENTALE FLORAL', false, false, false],
  ['133', 'Sillage Divin', 'FLORAL', false, false, false],
  ['134', 'Lumière Botanique', 'FLORAL', false, false, false],
  ['135', 'Jasmin Envoûtant', 'ORIENTALE VANILLÉE', false, false, false],
  ['136', 'Framboise Ambrée', 'ORIENTALE FLORAL', false, false, false],
  ['137', 'Fleur de Soir', 'ORIENTALE FLORAL', false, false, false],
  ['138', "Fleur d'Ambre", 'ORIENTALE FLORAL', false, false, false],
  ['139', 'Muse Florale', 'FLORAL', false, false, false],
  ['140', 'Eclat sacré', 'ORIENTALE FLORAL', true, false, false],
  ['141', 'Douce Essence', 'FLORAL', false, false, false],
  ['142', 'Iris de Soie', 'CHYPRÉ FLORAL', false, false, false],
  ['143', 'Nectar Doré', 'CHYPRÉE FRUITÉE', false, false, false],
  ['144', 'Magnolia Vanillé', 'ORIENTALE VANILLÉE', false, false, false],
  ['146A', 'Jasmin Doré', 'FLORAL BOISÉE MUSQUÉE', false, false, false],
  ['147', "Eclat d'Ambre", 'ORIENTALE ÉPICÉE', false, false, false],
  ['149A', 'Sillage Sublime', 'ORIENTALE FLORAL', false, false, false],
  ['150', 'Lumière Fraîche', 'HESPÉRIDÉE', false, false, false],
  ['151A', 'Cassis Impérial', 'ORIENTALE FLORAL', false, false, false],
  ['152', 'Eclat Vert', 'HESPÉRIDÉE AROMATIQUE', false, false, true],
  ['152A', 'Velours Fruité', 'FLORAL FRUITÉE', false, false, false],
  ['153', "Lait d'Or", 'ORIENTALE VANILLÉE', false, false, false],
  ['154', 'Fleur Blanche', 'FLORAL', false, false, true],
  ['154A', 'Nuit Addictive', 'ORIENTALE FLORAL', false, false, false],
  ['155', 'Vanille Satinée', 'ORIENTALE FLORAL', false, false, false],
  ['156A', 'Grenade Sucrée', 'ORIENTALE FLORAL', true, false, false],
  ['157', 'Caramel Sensuel', 'FLORAL FRUITÉE GOURMANDE', false, false, false],
  ['158', 'Aurore Marine', 'FLORAL AQUATIQUE', false, false, false],
  ['159A', 'Blanc Absolu', 'FLORAL', true, false, false],
  ['160A', 'Velours Rosé', 'FLORAL FRUITÉE', true, false, false],
  ['162A', 'Litchi Étoilé', 'ORIENTALE FLORAL', false, false, false],
  ['163A', 'Poire Divine', 'ORIENTALE VANILLÉE', true, false, false],
  ['164', 'Jasmin de Minuit', 'CHYPRÉ FLORAL', false, false, false],
  ['165', 'Brume Minérale', 'BOISÉE', false, false, false],
  ['166', 'Vanille Rebelle', 'ORIENTALE VANILLÉE', false, false, false],
  ['167', 'Passion Tendre', 'CHYPRÉE FRUITÉE', false, false, false],
  ['168', 'Pink Pivoine', 'FLORAL', false, false, false],
  ['169', 'Iris Envoûtant', 'ORIENTALE BOISÉE', false, false, false],
  ['170', 'Féminin Absolu', 'FLORAL', false, false, true],
  ['171', 'Éveil Sensuel', 'ORIENTALE', false, false, false],
  ['172', 'Coeur de Miel', 'CHYPRÉ FLORAL', true, false, false],
  ['173', 'Libre Addiction', 'ORIENTALE VANILLÉE', false, false, false],
  ['174A', 'Soleil de Coco', 'FLORAL FRUITÉE GOURMANDE', false, false, false],
  ['175', 'Nuit Précieuse', 'ORIENTALE FLORAL', true, false, false],
  ['176', 'Lumière Orientale', 'FLORAL FRUITÉE MUSQUÉE', false, false, false],
  ['177', 'Essence Fatale', 'ORIENTALE FLORAL', true, false, false],
  ['178', 'Popcorn Sensuel', 'ORIENTALE FLORAL', false, false, false],
  ['179', 'Fleur Féroce', 'ORIENTALE FOUGÈRE', true, false, false],
];

const HOMME = [
  ['200', 'Sillage Précieux', 'BOISÉE ÉPICÉE', true, false, false],
  ['201', 'Force Marine', 'BOISÉE AQUATIQUE', true, false, false],
  ['202', 'Ligne Sensuelle', 'ORIENTALE FOUGÈRE', true, false, false],
  ['203', 'Fraîcheur Vétiver', 'AROMATIQUE VERT', true, false, false],
  ['204', 'Sillage Obscur', 'BOISÉE ÉPICÉE', true, false, false],
  ['205', 'Praliné Noir', 'ORIENTALE BOISÉE', true, false, false],
  ['206', "Fraîcheur d'Horizon", 'AROMATIQUE AQUATIQUE', true, false, false],
  ['207', 'Vibration Pure', 'BOISÉE AROMATIQUE', true, false, false],
  ['208', "Bois d'Azur", 'HESPÉRIDÉE AQUATIQUE', true, false, false],
  ['209', 'Lumière Rebelle', 'FOUGÈRE AROMATIQUE', true, false, false],
  ['210', 'Esprit Boisé', 'FOUGÈRE AROMATIQUE', true, false, false],
  ['211', 'Eclat Minéral', 'BOISÉE ÉPICÉE', true, false, false],
  ['212', 'Eclat Viril', 'ORIENTALE BOISÉE', true, false, false],
  ['213', 'Energie Noble', 'BOISÉE ÉPICÉE', false, false, false],
  ['214', 'Accord Majeur', 'BOISÉE AROMATIQUE', false, false, false],
  ['215', 'Eclat Pur', 'BOISÉE FLORAL MUSQUÉE', false, false, false],
  ['216', 'Bois Céleste', 'HESPÉRIDÉE AROMATIQUE', true, false, false],
  ['218', 'Force Sucrée', 'ORIENTALE BOISÉE', false, false, false],
  ['219', 'Pure Vibration', 'HESPÉRIDÉE AROMATIQUE', false, false, false],
  ['221', 'Eclat Secret', 'ORIENTALE BOISÉE', false, false, false],
  ['222', 'Ambre Délicat', 'BOISÉE FLORAL MUSQUÉE', false, false, false],
  ['224', 'Feu Secret', 'BOISÉE ÉPICÉE', false, false, false],
  ['225', 'Force Libre', 'FOUGÈRE AROMATIQUE', true, false, false],
  ['226', 'Mystère Ambré', 'ORIENTALE VANILLÉE', false, false, true],
  ['226A', 'Rupture Virile', 'CUIRÉE', false, false, false],
  ['227A', 'Noir Absolu', 'BOISÉE AROMATIQUE', false, false, false],
  ['229', 'Sillage Marin', 'AROMATIQUE AQUATIQUE', false, false, false],
  ['230', "Bois d'Air", 'BOISÉE ÉPICÉE', true, false, false],
  ['231A', 'Ambre Moderne', 'FOUGÈRE AROMATIQUE', true, false, false],
  ['232', 'Accord Suave', 'ORIENTALE BOISÉE', false, false, true],
  ['233A', 'Eclat Urbain', 'BOISÉE AROMATIQUE', false, false, false],
  ['234', 'Force Antique', 'FOUGÈRE AROMATIQUE', false, false, false],
  ['235A', 'Éclat Tropical', 'BOISÉE AROMATIQUE', true, false, false],
  ['236', 'Instinct Tonique', 'BOISÉE ÉPICÉE', true, false, false],
  ['237A', 'Caractère Absolu', 'ORIENTALE BOISÉE', false, false, false],
  ['238', 'Vert Absolu', 'BOISÉE AROMATIQUE', false, false, false],
  ['239', 'Liqueur Noire', 'AROMATIQUE ÉPICÉE', false, false, false],
];

// [ref, nom, famille, gd, lc, fin, genre attendu]
const PRESTIGE = [
  ['145P', 'Ambre Elégant', 'ORIENTALE FLORAL', false, false, false, 'femme'],
  ['148P', 'Or Blanc', 'ORIENTALE FLORAL', false, false, false, 'mixte'],
  ['160P', 'Vanille Impériale', 'AROMATIQUE', false, false, false, 'femme'],
  ['161P', 'Satin de Nuit', 'ORIENTALE FLORAL', true, true, false, 'femme'],
  ['170P', 'Élixir Sucré', 'FLORAL FRUITÉE GOURMANDE', false, false, false, 'femme'],
  ['217P', 'Éclat Brûlant', 'ORIENTALE FLORAL', false, false, false, 'mixte'],
  ['220P', 'Addiction Fraîche', 'ORIENTALE FOUGÈRE', false, false, false, 'homme'],
  ['222P', 'Zeste Royal', 'ORIENTALE ÉPICÉE', false, false, false, 'homme'],
  ['223P', 'Mystère Sacré', 'BOISÉE CHYPRÉE', true, true, false, 'mixte'],
  ['228P', 'Caramel Impérial', 'ORIENTALE VANILLÉE', false, false, false, 'mixte'],
  ['232P', 'Bois Electrique', 'AROMATIQUE', false, false, false, 'homme'],
];

const REMOVED = ['145', '148', '174', '227P', '228'];

const norm = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();

const byRef = new Map(products.map((p) => [p.ref, p]));
const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

function checkList(list, gamme, gender) {
  for (const [ref, name, famille, gd, lc, fin, genderOverride] of list) {
    const p = byRef.get(ref);
    if (!p) { errors.push(`${ref} : ABSENT du site`); continue; }
    check(norm(p.name) === norm(name), `${ref} : nom "${p.name}" ≠ PDF "${name}"`);
    check(norm(p.famille) === norm(famille), `${ref} : famille "${p.famille}" ≠ "${famille}"`);
    check(p.gelDouche === gd, `${ref} : gelDouche ${p.gelDouche} ≠ ${gd}`);
    check(p.laitCorps === lc, `${ref} : laitCorps ${p.laitCorps} ≠ ${lc}`);
    check(p.finDeCreation === fin, `${ref} : finDeCreation ${p.finDeCreation} ≠ ${fin}`);
    check(p.gamme === gamme, `${ref} : gamme ${p.gamme} ≠ ${gamme}`);
    const g = genderOverride || (ref === '219' ? 'mixte' : gender);
    check(p.gender === g, `${ref} : gender ${p.gender} ≠ ${g}`);
    check(!!p.inspiration, `${ref} : inspiration vide`);
    check((p.correspondances || []).length >= 2, `${ref} : correspondances < 2`);
    check((p.facettes || []).length >= 1, `${ref} : facettes vides`);
  }
}

checkList(FEMME, 'classique', 'femme');
checkList(HOMME, 'classique', 'homme');
checkList(PRESTIGE, 'prestige', null);

// Réfs supprimées + réfs en trop
for (const ref of REMOVED) check(!byRef.has(ref), `${ref} : devrait être SUPPRIMÉ`);
const expected = new Set([...FEMME, ...HOMME, ...PRESTIGE].map((r) => r[0]));
for (const p of products) check(expected.has(p.ref), `${p.ref} : réf INCONNUE des PDFs`);
check(products.length === expected.size, `total ${products.length} ≠ ${expected.size}`);

// Tarifs (plaquette)
const c = PRICING.classique, pr = PRICING.prestige;
check(c.parfum.price === 32 && c.parfum.volume === '75ml', 'classique parfum ≠ 32€/75ml');
check(pr.parfum.price === 42 && pr.parfum.volume === '75ml', 'prestige parfum ≠ 42€/75ml');
check(c.recharge.price === 30 && c.recharge.volume === '125ml', 'classique recharge ≠ 30€/125ml');
check(pr.recharge.price === 39 && pr.recharge.volume === '125ml', 'prestige recharge ≠ 39€/125ml');
check(c.vapo.price === 12 && c.vapo.volume === '10ml', 'classique vapo ≠ 12€/10ml');
check(pr.vapo.price === 12 && pr.vapo.volume === '10ml', 'prestige vapo ≠ 12€/10ml');
check(String(c.gelDouche.price).includes('14') && String(c.gelDouche.price).includes('15'), 'classique gel douche ≠ 14-15€');
check(pr.gelDouche.price === 15, 'prestige gel douche ≠ 15€');
check(c.laitCorps.price === 19 && pr.laitCorps.price === 19, 'lait corps ≠ 19€');

// Autres produits (plaquette)
const AP = {
  'Diffuseur Capilla|500ml': 50, 'Diffuseur Capilla|2500ml': 215,
  "Parfum d'Intérieur|500ml": 20, "Brume d'Oreiller|150ml": 15,
  'Savon Mains Exfoliant|300ml': 17.5, 'Coffret Home miniature|': 39,
};
check(AUTRES_PRODUITS.length === 6, 'AUTRES_PRODUITS ≠ 6 entrées');
for (const a of AUTRES_PRODUITS) {
  const key = `${a.name}|${a.volume}`;
  check(AP[key] === a.price, `autre produit ${key} : ${a.price}€ ≠ ${AP[key]}€`);
}

// Comptes annoncés par la plaquette
const femmeTotal = products.filter((p) => p.gender === 'femme').length;
const hommeClassique = products.filter((p) => p.gender === 'homme' && p.gamme === 'classique').length;
check(femmeTotal === 83, `femme total ${femmeTotal} ≠ 83 (plaquette)`);
check(hommeClassique === 36, `homme classique ${hommeClassique} ≠ 36 (plaquette)`);

if (errors.length) {
  console.log(`✗ ${errors.length} écart(s) :`);
  errors.forEach((e) => console.log('  -', e));
  process.exit(1);
} else {
  console.log(`✓ 0 écart — ${products.length} parfums vérifiés (nom, famille, gel douche, lait corps, fin de série, genre, gamme) + tarifs plaquette + autres produits + réfs supprimées.`);
}
