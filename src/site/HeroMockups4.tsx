// /machete/hero-4 — four reorganisations of the whole hero (photo background kept).
// Common rules: 2-line title, 1-line subtitle, no badge, one choice (battery type) + one button, no hover lift.
// The live answer is folded into short facts instead of a separate card.
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { type CheckerPreset } from './Checker';
import { HeroPhone, useAnswer, fmtDate } from './HeroParts';
import { SiteLayout } from './SiteLayout';
import { CATEGORIES } from '../data/regulations';
import { daysFrom } from '../lib/today';
import './heromock.css';
import './hero4.css';

type Set = (q: CheckerPreset) => void;
type P = { q: CheckerPreset; setQ: Set };
const TYPES = CATEGORIES[0]!.subtypes ?? [];
const SHORT: Record<string, string> = { lmt: 'E-bike și trotinete', ev: 'Mașini electrice', industrial: 'Stocare peste 2 kWh', portable: 'Portabile și auto' };

function Title() {
  return (<><h1>Pașaportul bateriilor importate</h1><p className="h4-sub">Făcut din documentele pe care le aveți deja.</p></>);
}

/** Type select + main button in one bar. */
function Bar({ q, setQ, short }: P & { short?: boolean }) {
  return (
    <form className="h4-bar" onSubmit={e => e.preventDefault()}>
      <label><small>Ce baterie importați?</small>
        <select value={q.sub} onChange={e => setQ({ ...q, sub: e.target.value })}>{TYPES.map(t => <option key={t.id} value={t.id}>{short ? SHORT[t.id] : t.label}</option>)}</select>
      </label>
      <Link className="btn primary lg" to="/inregistrare">Creează pașaportul <Icon name="arrowRight" size={16} /></Link>
    </form>
  );
}

/** The live answer as three plain facts. */
function useFacts(q: CheckerPreset) {
  const a = useAnswer(q);
  const h = a.head;
  const full = TYPES.find(t => t.id === q.sub)?.full;
  return {
    date: fmtDate(h?.date), days: h?.date ? daysFrom(a.today, h.date) : 0, law: h?.law ?? '',
    docs: a.docs.length, what: full ? 'Pașaport + cod QR pe fiecare bucată' : 'Cod QR cu informații, fără pașaport complet',
  };
}

function Facts({ q, variant }: { q: CheckerPreset; variant?: 'row' | 'stack' }) {
  const f = useFacts(q);
  return (
    <ul className={'h4-facts ' + (variant ?? 'row')}>
      <li><Icon name="calendar" size={17} /><span><b>Obligatoriu din {f.date}</b><small>peste {f.days} de zile</small></span></li>
      <li><Icon name="doc" size={17} /><span><b>{f.docs} documente</b><small>pe care le aveți deja</small></span></li>
      <li><Icon name="qr" size={17} /><span><b>{f.what.split(' pe ')[0].split(',')[0]}</b><small>{f.what.includes('pe fiecare') ? 'pe fiecare bucată' : 'fără pașaport complet'}</small></span></li>
    </ul>
  );
}

/** Small floating chips around the phone. */
function Chips({ q }: { q: CheckerPreset }) {
  const f = useFacts(q);
  return (
    <>
      <div className="h4-chip c1"><Icon name="calendar" size={16} /><span><small>Obligatoriu din</small><b>{f.date}</b></span></div>
      <div className="h4-chip c2"><Icon name="check" size={16} /><span><small>Extras din</small><b>{f.docs} documente PDF</b></span></div>
    </>
  );
}

/* ---------- A · centred ---------- */
function A({ q, setQ }: P) {
  const f = useFacts(q);
  return (
    <section className="h4-hero h4-a"><div className="wrap">
      <div className="h4a-top">
        <Title />
        <Bar q={q} setQ={setQ} />
        <p className="h4-meta">Obligatoriu din <b>{f.date}</b> · peste {f.days} de zile · {f.law}</p>
      </div>
      <div className="h4a-phone h4-pw"><Chips q={q} /><HeroPhone q={q} /></div>
    </div></section>
  );
}

/* ---------- B · text left, phone right ---------- */
function B({ q, setQ }: P) {
  return (
    <section className="h4-hero h4-b"><div className="wrap">
      <div className="h4b-grid">
        <div className="h4b-left">
          <Title />
          <Bar q={q} setQ={setQ} />
          <Facts q={q} />
        </div>
        <div className="h4b-right"><div className="h4-pw"><Chips q={q} /><HeroPhone q={q} /></div></div>
      </div>
    </div></section>
  );
}

/* ---------- C · glass panel on the right, flags free on the left ---------- */
function C({ q, setQ }: P) {
  return (
    <section className="h4-hero h4-c"><div className="wrap">
      <div className="h4c-grid">
        <div className="h4c-phone"><HeroPhone q={q} /></div>
        <div className="h4c-panel">
          <Title />
          <Bar q={q} setQ={setQ} short />
          <Facts q={q} variant="stack" />
        </div>
      </div>
    </div></section>
  );
}

/* ---------- D · title + phone on top, live strip at the bottom ---------- */
function D({ q, setQ }: P) {
  const f = useFacts(q);
  return (
    <section className="h4-hero h4-d"><div className="wrap">
      <div className="h4d-grid">
        <div className="h4d-left">
          <Title />
          <div className="h4d-ctas"><Link className="btn primary lg" to="/inregistrare">Creează pașaportul <Icon name="arrowRight" size={16} /></Link><a className="h4-link" href="#demo">Vezi un pașaport demo</a></div>
        </div>
        <div className="h4d-right"><HeroPhone q={q} /></div>
      </div>
      <div className="h4d-strip">
        <label><small>Ce baterie importați?</small><select value={q.sub} onChange={e => setQ({ ...q, sub: e.target.value })}>{TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}</select></label>
        <div><small>Obligatoriu din</small><b>{f.date}</b><span>peste {f.days} de zile</span></div>
        <div><small>Documente necesare</small><b>{f.docs} PDF-uri</b><span>pe care le aveți deja</span></div>
        <div><small>Ce primiți</small><b>{f.what.includes('pe fiecare') ? 'Pașaport + QR' : 'Cod QR'}</b><span>{f.what.includes('pe fiecare') ? 'pe fiecare bucată' : 'fără pașaport complet'}</span></div>
      </div>
    </div></section>
  );
}

function Label({ n, name, note }: { n: string; name: string; note: string }) {
  return <div className="hm2-label"><div className="wrap"><span>{n}</span><div><b>{name}</b><p>{note}</p></div></div></div>;
}

export default function HeroMockups4() {
  const [q, setQ] = useState<CheckerPreset>({ cat: 'baterii', sub: 'lmt', role: 'importer', b2c: true });
  const stages: [string, string, string, ReactNode][] = [
    ['A', 'Centrat', 'Titlul, o singură bară (tipul bateriei + buton) și data, toate pe mijloc. Telefonul iese de jos, cu două etichete pe lângă el.', <A q={q} setQ={setQ} />],
    ['B', 'Text în stânga, telefon în dreapta (recomandat)', 'Fără cardul separat: răspunsul devine trei rânduri scurte sub bară. În dreapta doar telefonul, mare, cu două etichete.', <B q={q} setQ={setQ} />],
    ['C', 'Panou pe dreapta, steagurile libere', 'Poza se vede curat în stânga. Tot textul stă într-un panou alb transparent în dreapta, telefonul lângă el.', <C q={q} setQ={setQ} />],
    ['D', 'Bandă cu răspunsul jos', 'Sus doar titlul, butonul și telefonul. Jos, pe toată lățimea, o bandă albă: alegeți tipul și vedeți data, documentele și ce primiți.', <D q={q} setQ={setQ} />],
  ];
  return (
    <SiteLayout>
      <div className="hm2-intro"><div className="wrap">
        <p><Link to="/">← Acasă</Link></p>
        <h2>Machete hero: reorganizare</h2>
        <p className="muted">Patru așezări noi peste aceeași poză. Toate au același text scurt, o singură alegere (tipul bateriei) și un singur buton. Rolul și „vindeți către” ies din hero și rămân în verificatorul de mai jos. Tipul ales e comun tuturor machetelor.</p>
      </div></div>
      {stages.map(([n, name, note, el]) => <div key={n}><Label n={n} name={name} note={note} />{el}</div>)}
    </SiteLayout>
  );
}
