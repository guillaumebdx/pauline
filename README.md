# La Parfumerie de Pauline

## Commandes

- `npm run dev` — développement local (http://localhost:5173, page PDF : http://localhost:5173/pdf/)
- `npm run build` — build de production dans `dist/`
- `npm run preview` — tester le build (http://localhost:4173)
- `node scripts/verify-donnees-082026.mjs` — vérifie products.js contre les documents client 08/2026
- `node scripts/generate-listes-pdf.mjs` — régénère les listes A4 (HTML dans `exports/`, PDFs dans `public/pdf/` + `exports/`). Après régénération, incrémenter `VERSION` dans `src/components/PdfPage.jsx` (cache navigateur).

## Déploiement VPS

```bash
git pull
npm install       # utile seulement si package.json a changé
npm run build     # dist/ est servi par le serveur web
```

Les JS/CSS sont fingerprintés par Vite (nouveau hash à chaque build) : pas de souci de cache
sur les tarifs. Les PDFs de `/pdf/` sont versionnés par query string (`?v=082026`).

## Mise à jour des tarifs (cycle client)

La cliente fournit un dossier `src/assets/data MMYYYY/` : les PDFs « univers olfactifs »
ne contiennent **pas de prix** — la plaquette est la source des tarifs. Conventions des
PDFs : rouge = fin de série, violet = lait corps disponible, ✓ = gel douche, F/M/H = genre.
Tout vit dans `src/data/products.js`.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
