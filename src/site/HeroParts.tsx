// Hero building blocks (H3 layout): copy, checker form, live answer card, supplier phone, proof strip.
// Shared by the Home page and /machete/hero.
import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { ROLES, STATUS_LABEL, type CheckerPreset } from './Checker';
import { CATEGORIES, ROLE_NOTE } from '../data/regulations';
import { daysFrom, useToday } from '../lib/today';
import { IPhone } from '../components/IPhone';
import { BatteryProduct } from '../components/BatteryProduct';
import './heromock.css';

export const fmtDate = (iso?: string) => (iso ? iso.split('-').reverse().join('.') : '');
const GRAN: Record<string, string> = { item: 'per bucată, cu cod QR pe fiecare produs', model_eprel: 'per model, legat de baza EPREL', doc: 'în locul declarației de conformitate', general: 'pe produs și în anunțul online' };

/** Derives the hero answer for a checker selection from the regulatory catalogue. */
export function useAnswer(q: CheckerPreset) {
  const today = useToday();
  return useMemo(() => {
    const c = CATEGORIES.find(x => x.id === q.cat)!;
    const obs = c.obligations.filter(o => (!o.b2cOnly || q.b2c) && (!o.subtypes || !c.subtypes || o.subtypes.includes(q.sub ?? '')));
    const firm = obs.filter(o => o.status === 'adopted' && o.date && daysFrom(today, o.date) > 0).sort((a, b) => a.date!.localeCompare(b.date!))[0];
    const now = obs.find(o => o.status === 'in_force');
    const ind = obs.find(o => o.status === 'indicative');
    const head = firm ?? now ?? ind ?? obs[0];
    const smallBattery = c.id === 'baterii' && q.sub === 'portable';
    return { today, c, obs, head, gran: smallBattery ? 'doar cod QR cu informații, fără pașaport complet' : GRAN[c.family], docs: c.documents, role: ROLE_NOTE[q.role] };
  }, [q, today]);
}

export function HeroCopy({ center }: { center?: boolean }) {
  return (
    <div className={'hm2-copy' + (center ? ' center' : '')}>
      <h1>Pașaportul bateriilor importate</h1>
      <p>Făcut din documentele pe care le aveți deja.</p>
    </div>
  );
}

export function HeroForm({ q, setQ, layout = 'grid', onVerify }: { q: CheckerPreset; setQ: (q: CheckerPreset) => void; layout?: 'grid' | 'row'; onVerify?: () => void }) {
  const c = CATEGORIES.find(x => x.id === q.cat)!;
  const multi = CATEGORIES.length > 1;
  const fields = (multi ? 1 : 0) + (c.subtypes ? 1 : 0) + 2;
  return (
    <form className={'hm2-form ' + layout + (fields === 3 ? ' three' : '')} onSubmit={e => { e.preventDefault(); onVerify?.(); }}>
      {multi && <label><small>Ce importați?</small>
        <select value={q.cat} onChange={e => { const n = CATEGORIES.find(x => x.id === e.target.value)!; setQ({ ...q, cat: n.id, sub: n.subtypes?.[0]?.id }); }}>{CATEGORIES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
      </label>}
      {c.subtypes && <label><small>{multi ? 'Ce fel?' : 'Ce baterie importați?'}</small><select value={q.sub} onChange={e => setQ({ ...q, sub: e.target.value })}>{c.subtypes.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}</select></label>}
      <label><small>Rolul vostru</small><select value={q.role} onChange={e => setQ({ ...q, role: e.target.value as CheckerPreset['role'] })}>{ROLES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}</select></label>
      <label><small>Vindeți către</small><select value={q.b2c ? 'b2c' : 'b2b'} onChange={e => setQ({ ...q, b2c: e.target.value === 'b2c' })}><option value="b2c">Consumatori</option><option value="b2b">Doar firme (B2B)</option></select></label>
      {onVerify ? <button className="btn primary lg">Vezi tot rezultatul</button> : <a className="btn primary lg" href="#verificator">Verifică</a>}
    </form>
  );
}

export function AnswerCard({ q, compact }: { q: CheckerPreset; compact?: boolean }) {
  const a = useAnswer(q);
  const h = a.head;
  return (
    <div className={'hm2-card' + (compact ? ' compact' : '')} aria-live="polite">
      <div className="hm2-card-top"><span>{a.c.name}{a.c.subtypes ? ` · ${a.c.subtypes.find(s => s.id === q.sub)?.label}` : ''}</span><span className={'stag ' + (h?.status ?? 'indicative')}>{h ? STATUS_LABEL[h.status] : '—'}</span></div>
      {h && (
        <div className="hm2-big">
          {h.status === 'indicative' ? <><b>{h.dateLabel}</b><span>dată indicativă, fără lege adoptată</span></>
            : h.status === 'in_force' ? <><b>Obligatoriu acum</b><span>din {fmtDate(h.date)}</span></>
            : h.date ? <><b>Obligatoriu din {fmtDate(h.date)}</b><span>peste {daysFrom(a.today, h.date)} de zile</span></> : <><b>{h.title}</b></>}
        </div>
      )}
      <ul className="hm2-facts">
        <li><Icon name="passport" size={16} /><span>{h?.title}</span></li>
        <li><Icon name="qr" size={16} /><span>Pașaport {a.gran}</span></li>
        <li><Icon name="doc" size={16} /><span><b>{a.docs.length} documente</b> din care facem pașaportul: {a.docs.slice(0, 2).join(', ')}…</span></li>
      </ul>
      {!compact && <p className="hm2-role">{a.role}</p>}
      <div className="hm2-card-foot"><Link className="btn primary" to="/inregistrare">Creează pașaportul <Icon name="arrowRight" size={15} /></Link>{h && <a className="hm2-src" href={h.url} target="_blank" rel="noreferrer">{h.law}</a>}</div>
    </div>
  );
}

/** Passport page per battery type, as the buyer sees it after scanning the QR code (shown inside the hero iPhone). */
export const PHONE_PASS: Record<string, { name: string; serial: string; rows: [string, string, '' | 'r' | 'a'][] }> = {
  lmt: { name: 'Baterie e-bike 48 V 14 Ah', serial: 'Serie SN-000187', rows: [['Producător', 'Shenzhen Cell', ''], ['Chimie', 'Litiu-ion NMC', ''], ['Capacitate', '14 Ah · 48 V', ''], ['Amprentă CO₂', '68 kg/kWh', ''], ['Stare (SoH)', 'Restricționat', 'r']] },
  ev: { name: 'Baterie auto electrică 75 kWh', serial: 'Serie EV-4410', rows: [['Producător', 'Hefei Power', ''], ['Chimie', 'LFP', ''], ['Energie', '75 kWh · 400 V', ''], ['Reciclat', 'Co 16% · Li 6%', ''], ['Stare (SoH)', 'Restricționat', 'r']] },
  industrial: { name: 'Baterie stocare acasă 10 kWh', serial: 'Serie HS-0932', rows: [['Producător', 'Dongguan Energy', ''], ['Chimie', 'LFP', ''], ['Energie', '10,24 kWh', ''], ['Durată de viață', '6.000 cicluri', ''], ['Stare (SoH)', 'Restricționat', 'r']] },
  portable: { name: 'Acumulator unealtă 18 V', serial: 'Model T-18-4', rows: [['Producător', 'Ningbo Tools', ''], ['Chimie', 'Litiu-ion', ''], ['Capacitate', '4 Ah · 18 V', ''], ['Colectare', 'În România', ''], ['Declarație UE', 'PDF', '']] },
};

export function HeroPhone({ q }: { q: CheckerPreset }) {
  const p = PHONE_PASS[q.sub ?? 'lmt'] ?? PHONE_PASS.lmt!;
  const full = q.sub !== 'portable';
  return (
    <IPhone className="hm2-iphone" width={268} url="dpp4all.eu">
      <div className="pp-top"><b>DPP4ALL</b><span>{full ? 'Pașaportul bateriei' : 'Informații baterie'}</span></div>
      <div className="pp-hero"><span className="pp-pic"><BatteryProduct id={q.sub ?? 'lmt'} /></span><div><b>{p.name}</b><small>{p.serial}</small></div></div>
      <div className="pp-chips"><span>Reg. (UE) 2023/1542</span></div>
      <div className="pp-rows">{p.rows.map(([k, v, t]) => <div key={k}><span>{k}</span>{t ? <em className={t === 'a' ? 'a' : ''}><Icon name="lock" size={11} />{v}</em> : <b>{v}</b>}</div>)}</div>
      <div className="pp-docs"><small>Documente</small><span><Icon name="doc" size={12} />Declarația UE de conformitate</span><span><Icon name="recycle" size={12} />Unde predați bateria uzată</span></div>
    </IPhone>
  );
}
/** @deprecated kept for the older mockup pages */
export const SupplierPhone = HeroPhone;

export function ProofStrip() {
  return (
    <div className="hm2-proof">
      <span><Icon name="check" size={15} />Registrul UE al pașapoartelor e activ din 20.07.2026</span>
      <span><Icon name="check" size={15} />Construit pe standardele EN 18216–18223, citate în Jurnalul Oficial</span>
      <span><Icon name="check" size={15} />Date găzduite în România</span>
    </div>
  );
}

/** H3 hero: copy + form on the left, answer card with the supplier phone on the right. */
export function HeroH3({ q, setQ, onVerify }: { q: CheckerPreset; setQ: (q: CheckerPreset) => void; onVerify?: () => void }) {
  return (
    <>
      <div className="hm2-split">
        <div><HeroCopy /><HeroForm q={q} setQ={setQ} onVerify={onVerify} /><a className="hm2-demo" href="#demo">Vezi un pașaport demo →</a></div>
        <div className="hm2-stack"><AnswerCard q={q} compact /><HeroPhone q={q} /></div>
      </div>
      <ProofStrip />
    </>
  );
}

/** Animated blue-cyan background for the hero. Three soft colour blobs drift slowly.
 *  Only transform is animated (GPU compositor, no repaint, no per-frame JS); paused off-screen and for reduced motion. */
export function FlowBg() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('paused', !e!.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="hm-flow" aria-hidden="true"><i /><i /><i /></div>;
}
