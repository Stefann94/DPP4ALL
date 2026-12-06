// /machete/meniu — designs for the "Baterii" navbar dropdown (scope: batteries only, deadline 18.02.2027).
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { LogoMark } from '../components/LogoMark';
import { BatteryPicto } from '../components/BatteryPicto';
import { SiteLayout } from './SiteLayout';
import { CATEGORIES } from '../data/regulations';
import { daysUntil } from '../lib/format';
import './heromock.css';
import './batmenu.css';

const BAT = CATEGORIES[0]!;
const TYPES = BAT.subtypes ?? [];
const DEADLINE = '2027-02-18';
const HREF = '#verificator';
const need = (full?: boolean) => (full ? 'Pașaport complet' : 'Doar cod QR');

const Picto = BatteryPicto;

function Foot() {
  return (
    <div className="bm-foot">
      <a href="#termene"><Icon name="calendar" size={15} />Toate termenele</a>
      <a href="#demo"><Icon name="eye" size={15} />Pașaport demo</a>
      <a href="#intrebari"><Icon name="help" size={15} />Întrebări frecvente</a>
    </div>
  );
}

/* M1 — simple list */
function M1() {
  return (
    <div className="bm-menu m1">
      {TYPES.map(t => (
        <a key={t.id} href={HREF} className="m1-item">
          <span className="bm-ic"><Picto id={t.id} size={22} /></span>
          <span className="m1-txt"><b>{t.label}</b><small>{t.hint}</small></span>
          <span className={'bm-need' + (t.full ? ' full' : '')}>{need(t.full)}</span>
        </a>
      ))}
      <Foot />
    </div>
  );
}

/* M2 — two groups: full passport vs QR only */
function M2() {
  return (
    <div className="bm-menu m2">
      <div className="m2-cols">
        <div className="m2-col full">
          <div className="m2-h"><Icon name="passport" size={18} /><span><b>Pașaport complet</b><small>per bucată, din 18.02.2027</small></span></div>
          {TYPES.filter(t => t.full).map(t => <a key={t.id} href={HREF} className="m2-item"><Picto id={t.id} size={20} /><span><b>{t.label}</b><small>{t.hint}</small></span></a>)}
        </div>
        <div className="m2-col">
          <div className="m2-h"><Icon name="qr" size={18} /><span><b>Doar cod QR</b><small>cu informații, din 18.02.2027</small></span></div>
          {TYPES.filter(t => !t.full).map(t => <a key={t.id} href={HREF} className="m2-item"><Picto id={t.id} size={20} /><span><b>{t.label}</b><small>{t.hint}</small></span></a>)}
          <p className="m2-note">Nu trebuie pașaport complet, dar eticheta trebuie să aibă cod QR către informațiile bateriei.</p>
        </div>
      </div>
      <Foot />
    </div>
  );
}

/* M3 — list + preview panel */
function M3() {
  const [cur, setCur] = useState(TYPES[0]!.id);
  const t = TYPES.find(x => x.id === cur)!;
  return (
    <div className="bm-menu m3">
      <div className="m3-list">
        {TYPES.map(x => (
          <a key={x.id} href={HREF} className={'m3-item' + (x.id === cur ? ' on' : '')} onMouseEnter={() => setCur(x.id)} onFocus={() => setCur(x.id)}>
            <Picto id={x.id} size={20} /><span><b>{x.label}</b><small>{need(x.full)}</small></span><Icon name="chevronRight" size={15} />
          </a>
        ))}
      </div>
      <div className="m3-pane">
        <span className="bm-ic lg"><Picto id={t.id} size={30} /></span>
        <b className="m3-name">{t.label}</b>
        <small className="m3-hint">{t.hint}</small>
        <div className="m3-when"><small>{t.full ? 'Pașaport complet obligatoriu din' : 'Cod QR obligatoriu din'}</small><strong>18.02.2027</strong><span>peste {daysUntil(DEADLINE)} de zile</span></div>
        <ul>
          {t.full
            ? <><li><Icon name="passport" size={15} />Un pașaport pentru fiecare bucată, cu serie</li><li><Icon name="lock" size={15} />Date publice, pentru reparatori și pentru autorități</li></>
            : <><li><Icon name="qr" size={15} />Cod QR pe etichetă, către informațiile bateriei</li><li><Icon name="check" size={15} />Fără pașaport complet și fără registru</li></>}
          <li><Icon name="doc" size={15} />{BAT.documents.length} documente de cerut fabricii</li>
        </ul>
        <a className="btn primary" href={HREF}>Verifică acest tip <Icon name="arrowRight" size={15} /></a>
      </div>
    </div>
  );
}

/* M4 — types + deadline card */
function M4() {
  return (
    <div className="bm-menu m4">
      <div className="m4-types">
        <small className="bm-cap">Ce baterie importați?</small>
        {TYPES.map(t => (
          <a key={t.id} href={HREF} className="m4-item"><span className="bm-ic"><Picto id={t.id} size={20} /></span><span><b>{t.label}</b><small>{need(t.full)}</small></span></a>
        ))}
      </div>
      <div className="m4-side">
        <div className="m4-count">
          <small>Termen pentru pașaport</small>
          <strong>18.02.2027</strong>
          <span><b>{daysUntil(DEADLINE)}</b> de zile rămase</span>
          <i style={{ ['--p' as string]: `${Math.max(4, 100 - (daysUntil(DEADLINE) / 365) * 100)}%` }} />
        </div>
        <small className="bm-cap">Util</small>
        <a href="#demo" className="m4-link"><Icon name="eye" size={16} />Cum arată un pașaport</a>
        <a href="#furnizori" className="m4-link"><Icon name="users" size={16} />Ce cereți fabricii</a>
        <a href="#termene" className="m4-link"><Icon name="calendar" size={16} />Toate termenele</a>
      </div>
    </div>
  );
}

/* M5 — tiles with pictograms */
function M5() {
  return (
    <div className="bm-menu m5">
      <div className="m5-grid">
        {TYPES.map(t => (
          <a key={t.id} href={HREF} className={'m5-tile' + (t.full ? ' full' : '')}>
            <span className="m5-pic"><Picto id={t.id} size={40} /></span>
            <b>{t.label}</b>
            <small>{t.hint}</small>
            <span className={'bm-need' + (t.full ? ' full' : '')}>{need(t.full)}</span>
          </a>
        ))}
      </div>
      <Foot />
    </div>
  );
}

function Bar({ items, extra }: { items: ReactNode; extra?: ReactNode }) {
  return (
    <div className="bm-bar">
      <span className="bm-logo"><LogoMark size={36} c="#fff" bg="var(--accent)" a="#5eead4" /><b>DPP<span>4</span>ALL</b></span>
      {items}
      {extra}
    </div>
  );
}

const STD = <><span className="bm-btn">Verifică produsele</span><span className="bm-btn open">Baterii <Icon name="chevronDown" size={14} /></span><span className="bm-btn">Termene</span><span className="bm-btn">Prețuri</span></>;

function Stage({ n, name, note, children, bar }: { n: string; name: string; note: string; children?: ReactNode; bar?: ReactNode }) {
  return (
    <>
      <div className="hm2-label"><div className="wrap"><span>{n}</span><div><b>{name}</b><p>{note}</p></div></div></div>
      <section className="bm-stage"><div className="wrap">{bar ?? <Bar items={STD} />}{children && <div className="bm-under">{children}</div>}</div></section>
    </>
  );
}

export default function BatteryMenuMockups() {
  return (
    <SiteLayout>
      <div className="hm2-intro"><div className="wrap">
        <p><Link to="/">← Acasă</Link></p>
        <h2>Machete: meniul „Baterii”</h2>
        <p className="muted">Platforma acoperă acum doar bateriile, așa că meniul „Categorii” devine „Baterii”, cu cele 4 tipuri din Regulamentul (UE) 2023/1542. Un clic pe un tip deschide verificatorul cu el selectat.</p>
      </div></div>
      <Stage n="M1" name="Listă simplă" note="Patru rânduri: pictogramă, tip, exemple și ce trebuie (pașaport complet sau doar cod QR). Cel mai curat."><M1 /></Stage>
      <Stage n="M2" name="Două grupe" note="Separă clar ce are nevoie de pașaport complet de ce are nevoie doar de cod QR: întrebarea principală a importatorului."><M2 /></Stage>
      <Stage n="M3" name="Listă + previzualizare" note="Treceți cu mouse-ul peste un tip: în dreapta apar termenul, zilele rămase, ce trebuie făcut și câte documente cereți fabricii."><M3 /></Stage>
      <Stage n="M4" name="Tipuri + numărătoare" note="Tipurile în stânga; în dreapta termenul cu zilele rămase și scurtături utile. Pune accent pe termen, fără panică."><M4 /></Stage>
      <Stage n="M5" name="Carduri cu pictograme" note="Patru carduri cu desene simple (bicicletă, mașină, casă, telefon): se recunoaște tipul fără să citiți."><M5 /></Stage>
      <Stage n="M6" name="Fără meniu derulant" note="Cu o singură categorie, meniul poate dispărea: „Tipuri de baterii” duce la secțiunea de pe pagină, iar termenul stă discret în bară."
        bar={<Bar items={<><span className="bm-btn">Verifică bateria</span><span className="bm-btn">Tipuri de baterii</span><span className="bm-btn">Termene</span><span className="bm-btn">Prețuri</span></>} extra={<span className="bm-pill"><Icon name="calendar" size={14} />Pașaport obligatoriu din 18.02.2027 · {daysUntil(DEADLINE)} zile</span>} />} />
    </SiteLayout>
  );
}
