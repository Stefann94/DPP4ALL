// /machete/hero-7 — hero concepts from the 27.11 research: one field, one primary button, the process made visible.
// V1 „Răspunsul” (phone + PDF), V2 „Documentele” (process across the right side), V3 hybrid (answer + process cascade).
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { IPhone } from '../components/IPhone';
import { BatteryProduct } from '../components/BatteryProduct';
import { type CheckerPreset } from './Checker';
import { FlowBg, fmtDate, useAnswer } from './HeroParts';
import { SiteLayout } from './SiteLayout';
import { daysFrom } from '../lib/today';
import './heromock.css';
import './hero6.css';
import './hero7.css';

type Sub = 'lmt' | 'ev' | 'industrial' | 'portable';
const TYPES: [Sub, string][] = [['lmt', 'E-bike și trotinete'], ['ev', 'Mașini electrice'], ['industrial', 'Stocare acasă și industriale'], ['portable', 'Scule și alte portabile']];

/** Battery shown in the process: values with the document they were read from (only data required in Feb 2027). */
const PASS: Record<Sub, { name: string; serial: string; rows: [string, string, string][] }> = {
  lmt: { name: 'Baterie e-bike 48 V 14 Ah', serial: 'Serie SN-000187', rows: [['Producător', 'Shenzhen Cell', 'Declarația UE, p. 1'], ['Chimie', 'Litiu-ion NMC', 'Fișa tehnică, p. 2'], ['Capacitate', '14 Ah · 48 V', 'UN 38.3, p. 1'], ['Greutate', '3,6 kg', 'Fișa tehnică, p. 1']] },
  ev: { name: 'Baterie auto electrică 75 kWh', serial: 'Serie EV-4410', rows: [['Producător', 'Hefei Power', 'Declarația UE, p. 1'], ['Chimie', 'LFP', 'Fișa tehnică, p. 3'], ['Energie', '75 kWh · 400 V', 'UN 38.3, p. 2'], ['Greutate', '482 kg', 'Fișa tehnică, p. 1']] },
  industrial: { name: 'Baterie stocare acasă 10 kWh', serial: 'Serie HS-0932', rows: [['Producător', 'Dongguan Energy', 'Declarația UE, p. 1'], ['Chimie', 'LFP', 'Fișa tehnică, p. 2'], ['Energie', '10,24 kWh', 'IEC 62619, p. 4'], ['Greutate', '96 kg', 'Fișa tehnică, p. 1']] },
  portable: { name: 'Acumulator unealtă 18 V', serial: 'Model T-18-4', rows: [['Producător', 'Ningbo Tools', 'Declarația UE, p. 1'], ['Chimie', 'Litiu-ion', 'Fișa tehnică, p. 1'], ['Capacitate', '4 Ah · 18 V', 'UN 38.3, p. 1'], ['Greutate', '0,6 kg', 'Fișa tehnică, p. 1']] },
};

/* ---------- left column ---------- */

function Copy({ title, sub, wide }: { title: ReactNode; sub: string; wide?: boolean }) {
  return <div className={'hm2-copy h7-copy' + (wide ? ' wide' : '')}><h1>{title}</h1><p>{sub}</p></div>;
}

/** The single hero field (battery type) with the verdict right under it. */
function Ask({ q, setQ }: { q: CheckerPreset; setQ: (q: CheckerPreset) => void }) {
  const a = useAnswer(q);
  const date = a.head?.date ?? '2027-02-18';
  const days = daysFrom(a.today, date);
  const portable = q.sub === 'portable';
  return (
    <div className="h7-ask" aria-live="polite">
      <label><small>Ce baterie importați?</small>
        <select value={q.sub} onChange={e => setQ({ ...q, sub: e.target.value })}>{TYPES.map(([id, l]) => <option key={id} value={id}>{l}</option>)}</select>
      </label>
      <div className={'h7-verdict' + (portable ? ' soft' : '')}>
        <Icon name={portable ? 'qr' : 'calendar'} size={18} />
        {portable
          ? <div><b>Nu aveți nevoie de pașaport</b><p>Din {fmtDate(date)} aveți nevoie doar de un cod QR cu informații.</p></div>
          : <div><b>Obligatoriu din {fmtDate(date)}</b> <span>· peste {days} de zile</span><p>Pașaport și cod QR pentru fiecare baterie pusă pe piață de atunci{q.sub === 'industrial' ? ', dacă are peste 2 kWh' : ''}.</p></div>}
        <a href="https://eur-lex.europa.eu/eli/reg/2023/1542/oj" target="_blank" rel="noreferrer">Art. 77</a>
      </div>
    </div>
  );
}

function Actions({ upload }: { upload?: boolean }) {
  return (
    <>
      <div className="h7-actions">
        <Link className="btn primary lg" to="/inregistrare">{upload ? <><Icon name="upload" size={16} />Încarcă primul document</> : <>Creează pașaportul <Icon name="arrowRight" size={16} /></>}</Link>
        <a className="h7-demo" href="#demo">Vezi un pașaport demo →</a>
      </div>
      <p className="h7-price">De la <span className="h7-ph">… lei</span> pe pașaport · plătiți doar pașapoartele publicate <em>(text de confirmat)</em></p>
    </>
  );
}

/* ---------- visuals ---------- */

function PdfCard({ step }: { step?: boolean }) {
  return (
    <div className="h7-pdf">
      {step && <span className="h7-step">1 · Încărcați</span>}
      <div className="h7-pdf-files">
        <span className="on"><i>PDF</i>Declarație UE.pdf</span>
        <span><i>PDF</i>Raport UN 38.3.pdf</span>
        <span><i>PDF</i>Fișă tehnică.pdf</span>
      </div>
      <div className="h7-page" aria-hidden="true">
        <b>EU Declaration of Conformity</b>
        <i /><i className="hl" /><i className="s" /><i /><i className="hl s" /><i /><i className="s" />
      </div>
    </div>
  );
}

function FieldsCard({ q, step }: { q: CheckerPreset; step?: boolean }) {
  const p = PASS[(q.sub as Sub) ?? 'lmt'];
  return (
    <div className="h7-fields">
      {step && <span className="h7-step">2 · Verificați</span>}
      <div className="h7-fields-top"><b>Date găsite în documente</b><small>Aprobați fiecare câmp</small></div>
      {p.rows.map(([k, v, src], i) => (
        <div key={k} className="h7-field">
          <div><small>{k}</small><b>{v}</b><em><Icon name="doc" size={11} />{src}</em></div>
          {i < 3 ? <span className="ok"><Icon name="check" size={12} />Aprobat</span> : <span className="todo">Aprobă</span>}
        </div>
      ))}
      <div className="h7-missing"><Icon name="alert" size={13} />Lipsește: adresa producătorului</div>
    </div>
  );
}

function Phone({ q, width, step }: { q: CheckerPreset; width: number; step?: boolean }) {
  const sub = (q.sub as Sub) ?? 'lmt';
  const p = PASS[sub];
  const full = sub !== 'portable';
  return (
    <a className="h7-phone" href="#demo" aria-label="Deschide pașaportul demo">
      {step && <span className="h7-step">3 · Publicați</span>}
      <IPhone className="hm2-iphone" width={width} url="dpp4all.eu">
        <div className="pp-top"><b>DPP4ALL</b><span>{full ? 'Pașaportul bateriei' : 'Informații baterie'}</span></div>
        <div className="pp-hero"><span className="pp-pic"><BatteryProduct id={sub} /></span><div><b>{p.name}</b><small>{p.serial}</small></div></div>
        <div className="pp-chips"><span>Reg. (UE) 2023/1542</span></div>
        <div className="pp-rows">
          {p.rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
          <div><span>Stare (SoH)</span><em><Icon name="lock" size={11} />Restricționat</em></div>
        </div>
        <div className="pp-docs"><small>Documente</small><span><Icon name="doc" size={12} />Declarația UE de conformitate</span><span><Icon name="recycle" size={12} />Unde predați bateria uzată</span></div>
      </IPhone>
    </a>
  );
}

/* ---------- proof strip: facts with sources + a real person ---------- */

function Proof() {
  return (
    <div className="hm2-proof h7-proof">
      <a href="https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en" target="_blank" rel="noreferrer"><Icon name="check" size={15} />În 2027 nu vi se cer amprenta de carbon și conținutul reciclat</a>
      <a href="https://eur-lex.europa.eu/eli/dec_impl/2026/1736/oj" target="_blank" rel="noreferrer"><Icon name="check" size={15} />Pe standardele EN 18216 și EN 18219–18223 din Jurnalul Oficial</a>
      <span><Icon name="check" size={15} />Date găzduite în UE</span>
      <span className="h7-person"><i aria-hidden="true">?</i><span><b className="h7-ph">Nume fondator</b><small className="h7-ph">07xx xxx xxx</small></span></span>
    </div>
  );
}

/* ---------- page ---------- */

function Stage({ n, name, note, bg, children }: { n: string; name: string; note: string; bg: string; children: ReactNode }) {
  return (
    <>
      <div className="hm2-label"><div className="wrap"><span>{n}</span><div><b>{name}</b><p>{note}</p></div></div></div>
      <section className={'hm2-hero wide flow h6 h7 ' + bg}><FlowBg /><div className="wrap">{children}<Proof /></div></section>
    </>
  );
}

const BGS: [string, string][] = [['h6-light', 'Deschis, colorat'], ['h6-teal dark', 'Teal închis']];

export default function HeroMockups7() {
  const [q, setQ] = useState<CheckerPreset>({ cat: 'baterii', sub: 'lmt', role: 'importer', b2c: true });
  const [bg, setBg] = useState(BGS[0]![0]);
  return (
    <SiteLayout>
      <div className="hm2-intro"><div className="wrap">
        <p><Link to="/">← Acasă</Link></p>
        <h2>Machete hero: un câmp, un buton, documentele la vedere</h2>
        <p className="muted">Toate trei urmează research-ul: un singur buton principal („Vezi tot rezultatul” dispare), un singur câmp (tipul bateriei), afirmațiile corectate și cu sursă, preț și un om real. Textele marcate punctat sunt de completat.</p>
        <div className="h7-bgpick" role="group" aria-label="Fundal">
          <small>Fundal:</small>
          {BGS.map(([c, l]) => <button key={c} type="button" className={c === bg ? 'on' : ''} onClick={() => setBg(c)}>{l}</button>)}
        </div>
      </div></div>

      <Stage n="V1" name="Răspunsul" bg={bg} note="Structura de acum, simplificată: cardul din mijloc dispare, verdictul trece sub câmp. Lângă telefon, un PDF arată din ce s-a făcut pașaportul.">
        <div className="h7-split v1">
          <div className="h7-left"><Copy title="Pașaportul bateriilor importate" sub="Îl creați din documentele pe care le aveți deja." /><Ask q={q} setQ={setQ} /><Actions /></div>
          <div className="h7-v1-right"><div className="h7-v1-pdf"><PdfCard /></div><Phone q={q} width={280} /></div>
        </div>
      </Stage>

      <Stage n="V2" name="Documentele" bg={bg} note="Titlul spune ce faceți, nu ce e legea. Fără formular: verificarea trece în secțiunea următoare. Procesul ocupă dreapta: PDF → câmpuri cu sursa → pașaport, animat o singură dată.">
        <div className="h7-split v2">
          <div className="h7-left"><Copy wide title={<><span>Încărcați documentele.</span><span>Publicați pașaportul.</span></>} sub="Noi extragem datele, voi aprobați fiecare câmp." /><Actions upload /></div>
          <div className="h7-flow"><PdfCard step /><span className="h7-arrow" aria-hidden="true"><Icon name="chevronRight" size={20} /></span><FieldsCard q={q} step /><span className="h7-arrow" aria-hidden="true"><Icon name="chevronRight" size={20} /></span><Phone q={q} width={230} step /></div>
        </div>
      </Stage>

      <Stage n="V3" name="Răspunsul + procesul (recomandat)" bg={bg} note="Stânga ca la V1 (titlul actual, câmpul, verdictul, un buton). Dreapta arată cei trei pași în cascadă: documentul, câmpurile aprobate, pașaportul pe telefon.">
        <div className="h7-split v3">
          <div className="h7-left"><Copy title="Pașaportul bateriilor importate" sub="Îl creați din documentele pe care le aveți deja." /><Ask q={q} setQ={setQ} /><Actions /></div>
          <div className="h7-cascade"><PdfCard step /><FieldsCard q={q} step /><Phone q={q} width={260} step /></div>
        </div>
      </Stage>
    </SiteLayout>
  );
}
