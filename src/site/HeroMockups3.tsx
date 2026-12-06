// /machete/hero-3 — replacements for the hero's left column (pill + giant title + grey paragraph + boxed form).
// The right side (answer card + iPhone) stays as on Home, so only the left column is compared.
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { type CheckerPreset } from './Checker';
import { AnswerCard, HeroH3, HeroPhone, ProofStrip, useAnswer } from './HeroParts';
import { SiteLayout } from './SiteLayout';
import { CATEGORIES } from '../data/regulations';
import { daysFrom } from '../lib/today';
import './heromock.css';
import './hero3.css';

type Set = (q: CheckerPreset) => void;
const TYPES = CATEGORIES[0]!.subtypes ?? [];
/** Very short type names for the V1 headline sentence. */
const TINY: Record<string, string> = { lmt: 'baterii de e-bike', ev: 'baterii auto electrice', industrial: 'baterii de stocare', portable: 'baterii portabile' };
/** Battery types as they read inside a sentence. */
const SHORT: Record<string, string> = {
  lmt: 'baterii de e-bike și trotinete',
  ev: 'baterii pentru mașini electrice',
  industrial: 'baterii de stocare peste 2 kWh',
  portable: 'baterii portabile sau auto',
};
const fmtLong = (iso?: string) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  const months = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
  return `${Number(d)} ${months[Number(m) - 1]} ${y}`;
};

function TypeSelect({ q, setQ, inline, tiny }: { q: CheckerPreset; setQ: Set; inline?: boolean; tiny?: boolean }) {
  return (
    <select className={inline ? 'h3v-inl' : undefined} value={q.sub} onChange={e => setQ({ ...q, sub: e.target.value })} aria-label="Tipul bateriei">
      {TYPES.map(t => <option key={t.id} value={t.id}>{tiny ? TINY[t.id] : inline ? SHORT[t.id] : t.label}</option>)}
    </select>
  );
}

const Right = ({ q }: { q: CheckerPreset }) => <div className="hm2-stack"><AnswerCard q={q} compact /><HeroPhone q={q} /></div>;

/* ---------- V1 · one sentence you complete ---------- */
function V1({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  return (
    <div className="hm2-split">
      <div className="h3v-v1">
        <h1>
          Importăm <TypeSelect q={q} setQ={setQ} inline tiny /> și le vindem{' '}
          <select className="h3v-inl" value={q.b2c ? 'b2c' : 'b2b'} onChange={e => setQ({ ...q, b2c: e.target.value === 'b2c' })} aria-label="Cui vindeți">
            <option value="b2c">consumatorilor</option><option value="b2b">doar firmelor</option>
          </select>.
        </h1>
        <p>Răspunsul e alături, cu legea și data. Pașaportul îl facem din actele pe care le aveți deja: declarația de conformitate, raportul UN 38.3, fișa tehnică.</p>
        <div className="h3v-ctas"><Link className="btn primary lg" to="/inregistrare">Creează pașaportul</Link><a className="h3v-link" href="#demo">Vezi un pașaport demo <Icon name="arrowRight" size={15} /></a></div>
      </div>
      <Right q={q} />
    </div>
  );
}

/* ---------- V2 · the deadline is the headline ---------- */
function V2({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  const a = useAnswer(q);
  const h = a.head;
  const t = TYPES.find(x => x.id === q.sub);
  const days = h?.date ? daysFrom(a.today, h.date) : 0;
  return (
    <div className="hm2-split">
      <div className="h3v-v2">
        <span className="law">{h?.law ?? 'Regulamentul (UE) 2023/1542'}</span>
        <div className="big">{fmtLong(h?.date)}</div>
        <div className="count"><b>{days}</b> de zile rămase <i aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <em key={i} className={i < 24 - Math.min(24, Math.round(days / 15)) ? 'on' : ''} />)}</i></div>
        <p>De la această dată, fiecare baterie {t ? SHORT[t.id].replace('baterii ', '') : ''} pusă pe piața UE are nevoie de {t?.full ? 'pașaport digital și cod QR' : 'cod QR cu informații'}. Îl facem din actele pe care le aveți deja.</p>
        <div className="h3v-row"><label><small>Ce baterie importați?</small><TypeSelect q={q} setQ={setQ} /></label><Link className="btn primary lg" to="/inregistrare">Creează pașaportul</Link></div>
      </div>
      <div className="h3v-phone-only"><HeroPhone q={q} /></div>
    </div>
  );
}

/* ---------- V3 · the battery's file of documents ---------- */
function V3({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  const a = useAnswer(q);
  return (
    <div className="hm2-split">
      <div className="h3v-v3">
        <h1>Aveți actele bateriei. Noi facem din ele pașaportul.</h1>
        <div className="h3v-for">Pentru <TypeSelect q={q} setQ={setQ} inline /> vă trebuie:</div>
        <ol className="h3v-docs">
          {a.docs.map((d, i) => <li key={d}><span className="n">{String(i + 1).padStart(2, '0')}</span><span className="t">{d}</span><span className="pdf">PDF</span></li>)}
        </ol>
        <div className="h3v-drop"><Icon name="upload" size={18} /><span><b>Trageți aici un PDF</b> și vedeți în 30 de secunde ce câmpuri extragem.</span><Link className="btn primary" to="/inregistrare">Încarcă</Link></div>
      </div>
      <Right q={q} />
    </div>
  );
}

/* ---------- V4 · plain sentence + three steps ---------- */
function V4({ q, setQ }: { q: CheckerPreset; setQ: Set }) {
  return (
    <div className="hm2-split">
      <div className="h3v-v4">
        <h1>Pașaportul digital al bateriilor importate, făcut din documentele pe care le aveți deja.</h1>
        <ol className="h3v-steps">
          <li><span className="n">01</span><b>Încărcați PDF-urile</b><span>Declarația, UN 38.3, fișa tehnică</span></li>
          <li><span className="n">02</span><b>Verificați câmpurile</b><span>Fiecare valoare, cu pagina ei</span></li>
          <li><span className="n">03</span><b>Lipiți codul QR</b><span>Pe produs, din 18.02.2027</span></li>
        </ol>
        <div className="h3v-row"><label><small>Ce baterie importați?</small><TypeSelect q={q} setQ={setQ} /></label><a className="btn primary lg" href="#verificator">Vezi ce vi se aplică</a></div>
      </div>
      <Right q={q} />
    </div>
  );
}

function Stage({ n, name, note, children, tint }: { n: string; name: string; note: string; children: ReactNode; tint?: boolean }) {
  return (
    <>
      <div className="hm2-label"><div className="wrap"><span>{n}</span><div><b>{name}</b><p>{note}</p></div></div></div>
      <section className={'hm2-hero' + (tint ? ' tint' : '')}><div className="wrap">{children}<ProofStrip /></div></section>
    </>
  );
}

export default function HeroMockups3() {
  const [q, setQ] = useState<CheckerPreset>({ cat: 'baterii', sub: 'lmt', role: 'importer', b2c: true });
  return (
    <SiteLayout>
      <div className="hm2-intro"><div className="wrap">
        <p><Link to="/">← Acasă</Link></p>
        <h2>Machete hero: partea stângă</h2>
        <p className="muted">Fără pastila de deasupra, fără titlul pe trei rânduri, fără paragraful gri, fără formularul în cutie. Dreapta (cardul și telefonul) rămâne ca acum. Tipul de baterie e comun: schimbați-l într-o machetă și se schimbă în toate.</p>
      </div></div>
      <div className="hm2-label"><div className="wrap"><span>F</span><div><b>Fundal cu steaguri, fără fade</b><p>Hero-ul de acum, peste poza oglindită. Albul spre stânga nu e pus încă, ca să vedem poza curată.</p></div></div></div>
      <section className="hm2-hero photo wide"><div className="wrap"><HeroH3 q={q} setQ={setQ} /></div></section>
      <Stage n="1" name="O propoziție pe care o completați" note="Titlul e chiar întrebarea: alegeți tipul și cui vindeți direct în text. Fără formular separat; răspunsul apare în cardul din dreapta." tint><V1 q={q} setQ={setQ} /></Stage>
      <Stage n="2" name="Data ca titlu" note="Termenul legal e cel mai mare lucru de pe ecran, cu zilele rămase. Fără cardul din dreapta (ar repeta data), doar telefonul."><V2 q={q} setQ={setQ} /></Stage>
      <Stage n="3" name="Dosarul bateriei (recomandat)" note="Spune exact ce face platforma: lista documentelor pentru tipul ales și locul unde le încărcați. Concret, nu slogan." tint><V3 q={q} setQ={setQ} /></Stage>
      <Stage n="4" name="O frază simplă și trei pași" note="Cea mai sobră: titlu la mărime normală, pe două rânduri, apoi cei trei pași de lucru și alegerea tipului."><V4 q={q} setQ={setQ} /></Stage>
    </SiteLayout>
  );
}
