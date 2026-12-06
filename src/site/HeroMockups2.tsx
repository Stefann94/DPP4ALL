// /machete/hero-2 — hero alternatives without the generic "pill + giant title + grey paragraph" pattern.
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { QrCode } from '../components/Codes';
import { BatteryPicto } from '../components/BatteryPicto';
import { SiteLayout } from './SiteLayout';
import { ROLES, type CheckerPreset } from './Checker';
import { AnswerCard, ProofStrip, SupplierPhone } from './HeroParts';
import { CATEGORIES } from '../data/regulations';
import './heromock.css';
import './hero2.css';

const TYPES = CATEGORIES[0]!.subtypes ?? [];
const DEMO_URL = typeof window !== 'undefined' ? `${window.location.origin}/p/pp_homecell10` : null;
type Set = (q: CheckerPreset) => void;

/* ---------- shared bits ---------- */

/** Four big battery-type buttons (the question itself is the heading). */
function TypePicker({ q, setQ, size = 'lg' }: { q: CheckerPreset; setQ: Set; size?: 'lg' | 'sm' }) {
  return (
    <div className={'h2v-types ' + size} role="radiogroup" aria-label="Tipul bateriei">
      {TYPES.map(t => (
        <button key={t.id} type="button" role="radio" aria-checked={q.sub === t.id} className="h2v-type" onClick={() => setQ({ ...q, sub: t.id })}>
          <span className="pic"><BatteryPicto id={t.id} size={size === 'lg' ? 34 : 24} /></span>
          <b>{t.label}</b>
          {size === 'lg' && <small>{t.hint}</small>}
          <span className={'need' + (t.full ? ' full' : '')}>{t.full ? 'Pașaport complet' : 'Doar cod QR'}</span>
        </button>
      ))}
    </div>
  );
}

function RoleLine({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  return (
    <div className="h2v-roleline">
      <label>Sunt <select value={q.role} onChange={e => setQ({ ...q, role: e.target.value as CheckerPreset['role'] })}>{ROLES.map(r => <option key={r.id} value={r.id}>{r.label.toLowerCase()}</option>)}</select></label>
      <label>și vând către <select value={q.b2c ? 'b2c' : 'b2b'} onChange={e => setQ({ ...q, b2c: e.target.value === 'b2c' })}><option value="b2c">consumatori</option><option value="b2b">firme (B2B)</option></select></label>
    </div>
  );
}

type Tier = 'public' | 'restricted' | 'authority';
type Row = { k: string; v: string; tier: Tier; note?: string; side?: 'l' | 'r' };
const PASS: Record<string, { name: string; sub: string; rows: Row[] }> = {
  lmt: { name: 'Baterie e-bike 48 V 14 Ah', sub: 'Pașaport per bucată · SN-000187', rows: [
    { k: 'Producător', v: 'Shenzhen Cell Co., CN', tier: 'public', note: 'Codul QR de pe baterie deschide pagina asta', side: 'l' },
    { k: 'Importator', v: 'SC Exemplu SRL, RO', tier: 'public' },
    { k: 'Chimie', v: 'Litiu-ion NMC 811', tier: 'public', note: 'Completat de fabrică, în chineză, tradus automat', side: 'r' },
    { k: 'Capacitate', v: '14 Ah · 48 V · 672 Wh', tier: 'public' },
    { k: 'Amprentă de carbon', v: '68 kg CO₂e/kWh', tier: 'public', note: 'Din declarația fabricii, verificată de voi', side: 'l' },
    { k: 'Stare (SoH)', v: '96%', tier: 'restricted', note: 'Doar reparatorii și reciclatorii o văd', side: 'r' },
    { k: 'Manual de demontare', v: 'PDF', tier: 'restricted' },
    { k: 'Rapoarte de test', v: 'UN 38.3 · IEC 62133', tier: 'authority', note: 'Doar pentru autorități', side: 'l' },
  ] },
  ev: { name: 'Baterie vehicul electric 75 kWh', sub: 'Pașaport per bucată · EV-4410', rows: [
    { k: 'Producător', v: 'Hefei Power Cells, CN', tier: 'public', note: 'Codul QR de pe baterie deschide pagina asta', side: 'l' },
    { k: 'Importator', v: 'SC Exemplu SRL, RO', tier: 'public' },
    { k: 'Chimie', v: 'LFP', tier: 'public', note: 'Completat de fabrică, în chineză, tradus automat', side: 'r' },
    { k: 'Energie', v: '75 kWh · 400 V', tier: 'public' },
    { k: 'Conținut reciclat', v: 'Co 16% · Li 6% · Ni 6%', tier: 'public', note: 'Din declarația fabricii, verificată de voi', side: 'l' },
    { k: 'Stare (SoH)', v: '99%', tier: 'restricted', note: 'Doar reparatorii și reciclatorii o văd', side: 'r' },
    { k: 'Manual de demontare', v: 'PDF', tier: 'restricted' },
    { k: 'Due diligence', v: 'Raport 2027', tier: 'authority', note: 'Doar pentru autorități', side: 'l' },
  ] },
  industrial: { name: 'Baterie stocare acasă 10 kWh', sub: 'Pașaport per bucată · HS-0932', rows: [
    { k: 'Producător', v: 'Dongguan Energy, CN', tier: 'public', note: 'Codul QR de pe baterie deschide pagina asta', side: 'l' },
    { k: 'Importator', v: 'SC Exemplu SRL, RO', tier: 'public' },
    { k: 'Chimie', v: 'LFP', tier: 'public', note: 'Completat de fabrică, în chineză, tradus automat', side: 'r' },
    { k: 'Energie', v: '10,24 kWh · 51,2 V', tier: 'public' },
    { k: 'Durată de viață', v: '6.000 cicluri', tier: 'public', note: 'Din fișa tehnică încărcată de fabrică', side: 'l' },
    { k: 'Stare (SoH)', v: '97%', tier: 'restricted', note: 'Doar reparatorii și reciclatorii o văd', side: 'r' },
    { k: 'Piese de schimb', v: 'Listă și surse', tier: 'restricted' },
    { k: 'Rapoarte de test', v: 'IEC 62619 · UN 38.3', tier: 'authority', note: 'Doar pentru autorități', side: 'l' },
  ] },
  portable: { name: 'Acumulator unealtă 18 V 4 Ah', sub: 'Informații prin cod QR · fără pașaport complet', rows: [
    { k: 'Producător', v: 'Ningbo Tools Co., CN', tier: 'public', note: 'Codul QR de pe acumulator deschide pagina asta', side: 'l' },
    { k: 'Importator', v: 'SC Exemplu SRL, RO', tier: 'public' },
    { k: 'Chimie', v: 'Litiu-ion', tier: 'public', note: 'Completat de fabrică, în chineză, tradus automat', side: 'r' },
    { k: 'Capacitate', v: '4 Ah · 18 V · 72 Wh', tier: 'public' },
    { k: 'Colectare', v: 'Puncte de colectare în RO', tier: 'public', note: 'Obligatoriu și pentru bateriile mici', side: 'l' },
    { k: 'Declarația de conformitate', v: 'PDF', tier: 'public', note: 'Fără niveluri de acces: totul e public', side: 'r' },
  ] },
};
const TIER: Record<Tier, string> = { public: '', restricted: 'Interes legitim', authority: 'Autorități' };

/** Passport card whose rows line up with side annotations (3-column grid, one grid row per field). */
function AnnotatedPassport({ sub, oneSide }: { sub: string; oneSide?: boolean }) {
  const p = PASS[sub] ?? PASS.lmt!;
  return (
    <div className={'h2v-ann' + (oneSide ? ' one' : '')}>
      <div className="trow"><span className="note l" /><div className="card-top"><b>{p.name}</b><span>{p.sub}</span></div><span className="note r" /></div>
      {p.rows.map((r, i) => (
        <div className="trow" key={r.k}>
          <div className="note l">{r.note && !oneSide && r.side === 'l' && <span>{r.note}</span>}</div>
          <div className={'cell' + (i === p.rows.length - 1 ? ' last' : '')}>
            <span>{r.k}</span>
            {r.tier === 'public' ? <b>{r.v}</b> : <em className={r.tier}><Icon name="lock" size={11} />{TIER[r.tier]}</em>}
          </div>
          <div className="note r">{r.note && (oneSide || r.side === 'r') && <span>{r.note}</span>}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- variants ---------- */

function V1({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  return (
    <>
      <div className="hm2-split h2v-v1">
        <div>
          <h1 className="h2v-q">Ce baterie importați?</h1>
          <p className="h2v-qsub">Alegeți tipul: vedeți ce cere legea, de când și ce documente cereți fabricii.</p>
          <TypePicker q={q} setQ={setQ} />
          <RoleLine q={q} setQ={setQ} />
        </div>
        <div className="hm2-stack"><AnswerCard q={q} compact /><SupplierPhone q={q} /></div>
      </div>
      <ProofStrip />
    </>
  );
}

function V2({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  return (
    <div className="h2v-v2">
      <div className="h2v-v2-top">
        <h1 className="h2v-cap">Așa arată pașaportul unei baterii importate. Alegeți tipul:</h1>
        <TypePicker q={q} setQ={setQ} size="sm" />
      </div>
      <AnnotatedPassport sub={q.sub ?? 'lmt'} />
      <div className="h2v-ctas"><Link className="btn primary lg" to="/inregistrare">Faceți primul pașaport</Link><a className="btn lg" href="/p/pp_homecell10" target="_blank" rel="noreferrer">Deschideți pașaportul demo</a></div>
    </div>
  );
}

function BinIcon() {
  return (
    <svg width="34" height="40" viewBox="0 0 34 40" fill="none" stroke="currentColor" strokeWidth="2" aria-label="Simbolul de colectare separată">
      <path d="M7 10h20l-2 22H9z" /><path d="M5 10h24M13 6h8" /><circle cx="11" cy="35" r="2" /><circle cx="23" cy="35" r="2" /><path d="M3 3l28 34M31 3 3 37" />
    </svg>
  );
}

function V3() {
  return (
    <div className="h2v-v3">
      <div className="h2v-label" aria-label="Exemplu de etichetă de baterie">
        <div className="lbl-top"><b>VOLTARIA</b><span>RIDE 48</span></div>
        <div className="lbl-spec"><b>Li-ion 48 V · 14 Ah · 672 Wh</b><span>Capacitate nominală 14 Ah · Greutate 3,6 kg</span></div>
        <div className="lbl-row">
          <div className="lbl-syms"><BinIcon /><span className="ce">CE</span><span className="li">Li-ion</span></div>
          <div className="lbl-qr"><QrCode value={DEMO_URL} size={104} /><i className="ping" aria-hidden="true" /></div>
        </div>
        <div className="lbl-foot">Fabricat în China · Importator: SC Exemplu SRL, București · Lot L2611</div>
      </div>
      <div className="h2v-v3-txt">
        <svg className="h2v-arrow" viewBox="0 0 120 160" aria-hidden="true"><path d="M4 150 C 50 150, 64 34, 110 26" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" /><path d="m101 18 10 8-11 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        <h1 className="h2v-say">Din 18 februarie 2027, codul ăsta trebuie să ducă undeva.</h1>
        <p>La un pașaport digital cu datele bateriei, pentru fiecare bucată pe care o vindeți în UE. Îl facem împreună cu fabrica voastră.</p>
        <div className="h2v-ctas"><Link className="btn primary lg" to="/inregistrare">Faceți pașaportul la care duce <Icon name="arrowRight" size={16} /></Link><a className="btn lg" href="/p/pp_homecell10" target="_blank" rel="noreferrer">Scanați-l pe cel demo</a></div>
      </div>
    </div>
  );
}

function V4() {
  return (
    <div className="h2v-v4">
      <div className="h2v-before">
        <span className="h2v-tag">Azi</span>
        <div className="h2v-mail">
          <div className="hd"><b>Ningbo PowerCell Co.</b><em>acum 3 zile</em></div>
          <span className="sub">RE: RE: RE: battery passport data</span>
          <p>Dear friend, please see attached. Carbon footprint we don't have, can you explain what is this? Thanks</p>
          <div className="att"><span><Icon name="doc" size={12} />UN38.3_report.pdf</span><span><Icon name="doc" size={12} />MSDS_v2(1).pdf</span><span><Icon name="doc" size={12} />specs_v3.xlsx</span></div>
        </div>
        <div className="h2v-xls">
          {[['Capacitate', '14 Ah', 1], ['Chimie', 'NMC 811', 1], ['Amprentă de carbon', '?', 0], ['Conținut reciclat', '?', 0], ['Manual de demontare', 'lipsă', 0]].map(([k, v, ok]) => (
            <div key={k as string} className={ok ? '' : 'bad'}><span>{k}</span><b>{v}</b></div>
          ))}
        </div>
      </div>
      <div className="h2v-mid" aria-hidden="true"><span>cereți</span><Icon name="arrowRight" size={22} /><span>verificați</span><Icon name="arrowRight" size={22} /><span>publicați</span></div>
      <div className="h2v-after">
        <span className="h2v-tag ok">Cu DPP4ALL</span>
        <div className="h2v-pub">
          <div className="hd"><b>Baterie e-bike 48 V 14 Ah</b><span className="okb"><Icon name="check" size={12} />Publicat</span></div>
          {[['Capacitate', '14 Ah · 48 V'], ['Chimie', 'NMC 811'], ['Amprentă de carbon', '68 kg CO₂e/kWh'], ['Conținut reciclat', 'Co 16% · Li 6%'], ['Manual de demontare', 'PDF · interes legitim']].map(([k, v]) => <div key={k} className="r"><span>{k}</span><b>{v}</b></div>)}
          <div className="qr"><QrCode value={DEMO_URL} size={72} /><span>Gata de pus pe etichetă<br /><small>și de înregistrat în registrul UE</small></span></div>
        </div>
      </div>
      <h1 className="h2v-sr">DPP4ALL: pașapoarte digitale pentru bateriile importate</h1>
      <div className="h2v-ctas center"><Link className="btn primary lg" to="/inregistrare">Începeți gratuit</Link><a className="btn lg" href="#furnizori">Cum cerem datele fabricii</a></div>
    </div>
  );
}

function V5({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  return (
    <>
      <div className="hm2-split">
        <div className="h2v-note">
          <h1>Importați baterii din China?</h1>
          <p>Din 18 februarie 2027, fiecare baterie de trotinetă, mașină electrică sau stocare vândută în UE trebuie să aibă un pașaport digital, iar pentru cele aduse din afara UE răspundeți voi, ca importator.</p>
          <p>Vă arătăm exact ce se cere pentru bateriile voastre, cerem datele direct fabricii, în chineză, și publicăm pașaportul cu cod QR.</p>
          <div className="h2v-inline">
            <span>Bateria mea e</span>
            <select value={q.sub} onChange={e => setQ({ ...q, sub: e.target.value })}>{TYPES.map(t => <option key={t.id} value={t.id}>{t.label.toLowerCase()}</option>)}</select>
            <a className="btn primary" href="#verificator">Ce trebuie să fac? <Icon name="arrowRight" size={15} /></a>
          </div>
        </div>
        <div className="hm2-stack"><AnswerCard q={q} compact /><SupplierPhone q={q} /></div>
      </div>
      <ProofStrip />
    </>
  );
}

function V6({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  return (
    <>
      <div className="h2v-v6">
        <div>
          <h1 className="h2v-q">Ce baterie importați?</h1>
          <p className="h2v-qsub">Alegeți tipul: în dreapta vedeți pașaportul pe care trebuie să-l aibă.</p>
          <TypePicker q={q} setQ={setQ} />
          <RoleLine q={q} setQ={setQ} />
          <div className="h2v-ctas"><a className="btn primary lg" href="#verificator">Ce trebuie să fac <Icon name="arrowRight" size={16} /></a><a className="btn lg" href="#furnizori">Cere datele fabricii</a></div>
        </div>
        <AnnotatedPassport sub={q.sub ?? 'lmt'} oneSide />
      </div>
      <ProofStrip />
    </>
  );
}

function Stage({ n, name, note, children, tint }: { n: string; name: string; note: string; children: ReactNode; tint?: boolean }) {
  return (
    <>
      <div className="hm2-label"><div className="wrap"><span>{n}</span><div><b>{name}</b><p>{note}</p></div></div></div>
      <section className={'hm2-hero' + (tint ? ' tint' : '')}><div className="wrap">{children}</div></section>
    </>
  );
}

export default function HeroMockups2() {
  const [q, setQ] = useState<CheckerPreset>({ cat: 'baterii', sub: 'lmt', role: 'importer', b2c: true });
  return (
    <SiteLayout>
      <div className="hm2-intro"><div className="wrap">
        <p><Link to="/">← Acasă</Link></p>
        <h2>Machete hero, fără titlul uriaș</h2>
        <p className="muted">Fără eticheta de deasupra, fără titlul pe trei rânduri, fără paragraful gri. Alegerea tipului de baterie e comună: schimbați-l într-o machetă și se schimbă în toate.</p>
      </div></div>
      <Stage n="1" name="Verificatorul ca prim ecran" note="Întrebarea e titlul, la mărime normală. Cele 4 tipuri sunt butoane mari; răspunsul apare imediat în dreapta." tint><V1 q={q} setQ={setQ} /></Stage>
      <Stage n="2" name="Pașaportul adevărat, cu adnotări" note="Primul lucru vizibil e produsul: un pașaport real, cu note pe margine despre cine completează și cine vede fiecare câmp."><V2 q={q} setQ={setQ} /></Stage>
      <Stage n="3" name="Eticheta fizică" note="O etichetă de baterie cu cod QR și o singură propoziție: unde trebuie să ducă codul din 2027." tint><V3 /></Stage>
      <Stage n="4" name="Înainte și după" note="În stânga e-mailul fabricii și tabelul cu goluri, în dreapta pașaportul publicat. Povestea se înțelege fără titlu."><V4 /></Stage>
      <Stage n="5" name="Text scurt, la mărime normală" note="Două propoziții scrise ca o notă, nu ca un slogan, plus o întrebare completată direct în text." tint><V5 q={q} setQ={setQ} /></Stage>
      <Stage n="6" name="Recomandat: 1 + 2" note="Verificatorul în stânga, pașaportul cu adnotări în dreapta, care se schimbă după tipul ales."><V6 q={q} setQ={setQ} /></Stage>
    </SiteLayout>
  );
}
