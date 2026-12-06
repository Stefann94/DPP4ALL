// Regulatory catalogue. Scope: batteries only (Reg. (UE) 2023/1542, passport from 18.02.2027). Single source for the "Am nevoie de DPP?" checker,
// the deadlines timeline and (later) the category templates. Status rules:
//  in_force  = applies today            (badge: Obligatoriu acum)
//  adopted   = law adopted, future date  (badge: Lege adoptată)
//  indicative= Commission planning only, no delegated act adopted — NEVER shown as a firm deadline.
// Sources: research report "Platforme DPP și cerințe pe categorii" (Nov 2026). Items marked `verify` need an OJ check.

export type ObligationStatus = 'in_force' | 'adopted' | 'indicative' | 'pending';
export type Role = 'importer' | 'distributor' | 'brand' | 'marketplace';

export interface Obligation {
  title: string;
  detail: string;
  status: ObligationStatus;
  date?: string;            // ISO date; for indicative use the expected year/quarter start
  dateLabel?: string;       // human label when the date is approximate (e.g. "~2029")
  law: string;              // short legal reference
  url: string;              // official source
  b2cOnly?: boolean;        // only when selling to consumers
  subtypes?: string[];      // e.g. battery subtypes it applies to
  verify?: boolean;         // needs checking against the Official Journal
}

export interface CategoryReg {
  id: string;
  name: string;
  icon: string;             // Icon name
  family: 'item' | 'model_eprel' | 'doc' | 'general';
  badge: string;            // short status for the categories grid
  subtypes?: { id: string; label: string; hint?: string; full?: boolean }[]; // full = complete passport (else QR info only)
  obligations: Obligation[];
  documents: string[];      // documents the passport is built from (the importer already has them)
}

const ELI = (type: 'reg' | 'dir', y: number, n: number) => `https://eur-lex.europa.eu/eli/${type}/${y}/${n}/oj`;
const DPP_PAGE = 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en';

const GPSR: Obligation = {
  title: 'Identificare și siguranță (GPSR)', status: 'in_force', date: '2024-12-13', law: 'Reg. (UE) 2023/988', url: ELI('reg', 2023, 988), b2cOnly: true,
  detail: 'Tip, lot sau serie pe produs; datele producătorului și ale importatorului; avertismente în limba țării; aceleași date în anunțul online (Art. 19).',
};

export const CATEGORIES: CategoryReg[] = [
  {
    id: 'baterii', name: 'Baterii', icon: 'battery', family: 'item', badge: 'Obligatoriu 2027',
    subtypes: [
      { id: 'lmt', label: 'Transport ușor (e-bike, trotinetă)', hint: 'Biciclete și trotinete electrice, scutere ușoare', full: true },
      { id: 'ev', label: 'Vehicul electric', hint: 'Autoturisme electrice și hibride, camioane, autobuze', full: true },
      { id: 'industrial', label: 'Industrială / stocare > 2 kWh', hint: 'Stocare acasă, UPS, stivuitoare, baterii de rețea', full: true },
      { id: 'portable', label: 'Portabilă, SLI sau ≤ 2 kWh', hint: 'Telefoane, laptopuri, unelte, baterii auto de pornire', full: false },
    ],
    obligations: [
      GPSR,
      { title: 'Persoană responsabilă în UE', status: 'in_force', date: '2024-12-13', law: 'Reg. (UE) 2023/988, Art. 16', url: ELI('reg', 2023, 988), b2cOnly: true,
        detail: 'Un operator stabilit în UE (de regulă importatorul) trebuie numit pe produs sau pe ambalaj.' },
      { title: 'Pașaportul bateriei, pentru fiecare bucată', status: 'adopted', date: '2027-02-18', law: 'Reg. (UE) 2023/1542, Art. 77', url: ELI('reg', 2023, 1542), subtypes: ['lmt', 'ev', 'industrial'],
        detail: 'Pașaport per baterie, cu cod QR și 3 niveluri de acces: public, interes legitim, autorități.' },
      { title: 'Cod QR pe toate bateriile', status: 'adopted', date: '2027-02-18', law: 'Reg. (UE) 2023/1542, Art. 13(6)', url: ELI('reg', 2023, 1542),
        detail: 'Codul QR duce la informațiile despre baterie: declarația de conformitate, colectare, siguranță.' },
      { title: 'Due diligence pe lanțul de aprovizionare', status: 'adopted', date: '2027-08-18', law: 'Reg. (UE) 2025/1561', url: ELI('reg', 2025, 1561), subtypes: ['lmt', 'ev', 'industrial'],
        detail: 'Pentru operatori cu cifră de afaceri peste 40 mil. EUR. Raportul alimentează pașaportul.' },
      { title: 'Înregistrare în registrul UE', status: 'pending', law: 'Reg. de punere în aplicare (UE) 2026/1778', url: DPP_PAGE, subtypes: ['lmt', 'ev', 'industrial'],
        detail: 'Registrul funcționează din 20.07.2026, dar bateriile pot fi înregistrate abia după ce Comisia publică catalogul de date.' },
    ],
    documents: ['Declarația UE de conformitate', 'Raport UN 38.3 (transport)', 'IEC 62133 / IEC 62619', 'Fișa tehnică (capacitate, tensiuni, cicluri)', 'Fișa cu date de securitate (SDS)', 'Compoziția chimică și materiile prime critice'],
  },
];

export const ROLE_NOTE: Record<Role, string> = {
  importer: 'Fabrica e în afara UE: voi răspundeți de pașaport și de înregistrarea lui înainte de punerea în liberă circulație.',
  distributor: 'Verificați că pașaportul există și că eticheta poartă codul; răspunderea principală e a importatorului.',
  brand: 'Produsul poartă marca voastră: sunteți considerați producător, cu toate obligațiile lui.',
  marketplace: 'Datele GPSR trebuie afișate în fiecare anunț online; marketplace-urile le cer deja.',
};

/** Timeline entries (shown on Home and on /termene). `firm` = adopted law; otherwise indicative. */
export const TIMELINE: { date: string; label: string; cat: string; firm: boolean }[] = [
  { date: '2024-12-13', label: 'Siguranța produselor (GPSR)', cat: 'baterii', firm: true },
  { date: '2026-07-20', label: 'Registrul UE al pașapoartelor activ', cat: 'baterii', firm: true },
  { date: '2027-02-18', label: 'Pașaportul bateriei și codul QR', cat: 'baterii', firm: true },
  { date: '2027-08-18', label: 'Due diligence pe lanțul de aprovizionare', cat: 'baterii', firm: true },
];

export const CATALOG_UPDATED = '2026-11-25';
