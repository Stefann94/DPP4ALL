# DPP4ALL

Platformă pentru pașapoarte digitale de produs (DPP), pentru importatorii de produse fabricate în afara UE. Prima categorie complet acoperită: baterii (Reg. (UE) 2023/1542).

## Pornire

```bash
npm install
npm run dev
```

Se deschide la http://localhost:5180.

- `/`: site public (Acasă, verificatorul „Am nevoie de DPP?”, calendar de termene)
- `/panou`: aplicația (demo, autentificare cu orice e-mail din echipă)
- `/machete/...`: machete de design (navbar, butoane, logo)

Datele demo sunt inventate și se salvează în browser (localStorage). Backend-ul (API + PostgreSQL) urmează.

## Structură

- `src/site/`: site-ul public
- `src/pages/`: ecranele aplicației
- `src/api/`: stratul de date (store local + acțiuni, aceeași formă ca viitorul API REST)
- `src/data/`: catalogul de câmpuri (`fields.json`) și catalogul de reglementări (`regulations.ts`)
- `src/lib/`: validare, GS1 (GTIN, EAN-14, Digital Link), export EN 18223
- `cli/`: scriptul de import/validare din Excel/CSV (`node cli/dpp.mjs`)

## Comenzi

```bash
npm run build       # build de producție (+ pagina Acasă generată static)
npm run preview     # servește dist/ local, pe :4173
npm run typecheck   # verificare tipuri
node cli/dpp.mjs template --out sablon.xlsx
node cli/dpp.mjs validate produse.xlsx
```

## Viteză: pagina Acasă e statică

`npm run build` face trei pași: build-ul pentru browser, un build pentru Node (`src/entry-server.tsx`) și `scripts/prerender.mjs`, care scrie Acasă ca HTML complet în `dist/index.html`, cu CSS-ul inclus. Browserul o afișează fără să aștepte JavaScript; apoi React se atașează la ea (`hydrateRoot` în `src/main.tsx`).

- `dist/index.html`: Acasă, gata desenată. `dist/app.html`: învelișul gol pentru toate celelalte rute (aplicația).
- Fonturile Geist sunt găzduite local (`public/fonts`, licență OFL), fără Google Fonts.
- Textele cu date („peste N zile”) pornesc cu ziua build-ului și se recalculează în browser (`src/lib/today.ts`). Reconstruiți zilnic, ca HTML-ul static să rămână la zi.
- Pagini noi statice: adăugați-le în `PAGES` din `scripts/prerender.mjs`.

Server (nginx), cu compresie și cache lung pentru fișierele cu hash:

```nginx
root /var/www/dpp4all/dist;
gzip on; gzip_types text/css application/javascript application/json image/svg+xml;
location = / { try_files /index.html =404; }
location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location /fonts/  { add_header Cache-Control "public, max-age=31536000, immutable"; }
location / { try_files $uri /app.html; }
```
