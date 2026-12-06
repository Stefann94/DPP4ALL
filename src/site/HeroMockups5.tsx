// /machete/hero-5 — the middle answer card joined with the phone, and a hand holding the phone.
// Left column (copy + form) stays as on Home; the middle is left free for a later decision.
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { IPhone } from '../components/IPhone';
import { BatteryProduct } from '../components/BatteryProduct';
import { type CheckerPreset } from './Checker';
import { AnswerCard, HeroCopy, HeroForm, HeroPhone, PHONE_PASS, ProofStrip, fmtDate, useAnswer } from './HeroParts';
import { SiteLayout } from './SiteLayout';
import { daysFrom } from '../lib/today';
import './heromock.css';
import './hero5.css';

/** Right hand holding the phone: palm + fingertips behind it, thumb over the right edge.
 *  Coordinates are in phone units (phone = 100 × 217), so the hand scales with the phone. */
function Hand({ layer }: { layer: 'back' | 'front' }) {
  if (layer === 'front') return (
    <svg className="h5-hand front" viewBox="0 0 100 217" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="h5-th" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c98b6c" /><stop offset=".35" stopColor="#efc3a6" /><stop offset=".75" stopColor="#e2aa8b" /><stop offset="1" stopColor="#c48466" /></linearGradient>
        <linearGradient id="h5-nail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe7dc" /><stop offset="1" stopColor="#efc9b6" /></linearGradient>
      </defs>
      <path d="M110 232 C114 210 111 182 104.5 160 C102.5 153 97 152 96 158.5 C95.6 170 97.4 196 99 230 Z" fill="url(#h5-th)" />
      <path d="M96.9 159.5 C97.2 155.5 101.3 154.8 102.3 158.8 L102 166 C100.4 167.3 98 167.3 97.1 166.1 Z" fill="url(#h5-nail)" stroke="rgb(175 115 95 / .4)" strokeWidth=".25" />
      <path d="M97.6 186 q3.4 1.3 7.2 -.2" fill="none" stroke="rgb(150 92 72 / .3)" strokeWidth=".45" strokeLinecap="round" />
    </svg>
  );
  return (
    <svg className="h5-hand back" viewBox="0 0 100 217" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="h5-palm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cf9273" /><stop offset=".5" stopColor="#efc2a5" /><stop offset="1" stopColor="#cb8c6d" /></linearGradient>
        <radialGradient id="h5-tip" cx=".42" cy=".38" r=".7"><stop offset="0" stopColor="#f3caae" /><stop offset=".7" stopColor="#dfa587" /><stop offset="1" stopColor="#c4866a" /></radialGradient>
        <linearGradient id="h5-fade" gradientUnits="userSpaceOnUse" x1="0" y1="222" x2="0" y2="250"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <mask id="h5-mask" maskUnits="userSpaceOnUse" x="-60" y="-20" width="220" height="340"><rect x="-60" y="-20" width="220" height="340" fill="url(#h5-fade)" /></mask>
        <filter id="h5-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" /></filter>
      </defs>
      <g mask="url(#h5-mask)">
        <ellipse cx="58" cy="224" rx="50" ry="10" fill="rgb(15 42 54 / .16)" filter="url(#h5-blur)" />
        <path d="M14 200 C10 214 14 228 24 238 C30 244 33 252 34 270 L84 270 C86 256 92 246 100 238 C108 229 111 214 108 198 L100 180 L22 180 Z" fill="url(#h5-palm)" />
        <path d="M30 236 q14 6 30 4" fill="none" stroke="rgb(150 92 72 / .22)" strokeWidth=".6" strokeLinecap="round" />
      </g>
      {[[165, 5, 7], [149, 5.8, 8.2], [131, 6.2, 8.8], [113, 5.8, 8.4]].map(([y, rx, ry]) => (
        <ellipse key={y} cx="-.2" cy={y} rx={rx} ry={ry} transform={`rotate(-14 -.2 ${y})`} fill="url(#h5-tip)" stroke="rgb(150 92 72 / .3)" strokeWidth=".3" />
      ))}
    </svg>
  );
}

function Held({ children }: { children: ReactNode }) {
  return <div className="h5-hold"><Hand layer="back" />{children}<Hand layer="front" /></div>;
}

/** U2: the answer moves onto the phone screen, above the passport. */
function AnswerPhone({ q }: { q: CheckerPreset }) {
  const a = useAnswer(q);
  const h = a.head;
  const p = PHONE_PASS[q.sub ?? 'lmt'] ?? PHONE_PASS.lmt!;
  return (
    <IPhone className="hm2-iphone" width={280} url="dpp4all.eu">
      <div className="pp-top"><b>DPP4ALL</b><span>Pașaportul bateriei</span></div>
      <div className="h5-due">
        <small>{h?.law ?? 'Reg. (UE) 2023/1542'}</small>
        <b>Obligatoriu din {fmtDate(h?.date)}</b>
        <span>peste {h?.date ? daysFrom(a.today, h.date) : 0} de zile</span>
      </div>
      <div className="pp-hero"><span className="pp-pic"><BatteryProduct id={q.sub ?? 'lmt'} /></span><div><b>{p.name}</b><small>{p.serial}</small></div></div>
      <div className="pp-rows">{p.rows.slice(0, 4).map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
      <div className="h5-src"><Icon name="check" size={12} />Din {a.docs.length} documente încărcate</div>
    </IPhone>
  );
}

function Left({ q, setQ }: { q: CheckerPreset; setQ: (q: CheckerPreset) => void }) {
  return <div><HeroCopy /><HeroForm q={q} setQ={setQ} /><a className="hm2-demo" href="#demo">Vezi un pașaport demo →</a></div>;
}

function Stage({ n, name, note, children }: { n: string; name: string; note: string; children: ReactNode }) {
  return (
    <>
      <div className="hm2-label"><div className="wrap"><span>{n}</span><div><b>{name}</b><p>{note}</p></div></div></div>
      <section className="hm2-hero photo wide h5-hero"><div className="wrap">{children}<ProofStrip /></div></section>
    </>
  );
}

export default function HeroMockups5() {
  const [q, setQ] = useState<CheckerPreset>({ cat: 'baterii', sub: 'lmt', role: 'importer', b2c: true });
  return (
    <SiteLayout>
      <div className="hm2-intro"><div className="wrap">
        <p><Link to="/">← Acasă</Link></p>
        <h2>Machete hero: cardul unit cu telefonul, telefonul ținut în mână</h2>
        <p className="muted">Stânga rămâne ca acum. Cardul din mijloc nu mai stă separat, iar mijlocul rămâne liber; decidem după aceea ce punem acolo. Mâna e desenată (vector): dacă vrem una fotografică, o generăm separat.</p>
      </div></div>
      <Stage n="U1" name="Cardul lipit de telefon" note="Cardul stă în spatele telefonului, intrat sub marginea lui: se citesc ca un singur obiect, ținut în mână.">
        <div className="h5-split"><Left q={q} setQ={setQ} /><div className="h5-right"><div className="h5-cluster"><AnswerCard q={q} compact /><Held><HeroPhone q={q} /></Held></div></div></div>
      </Stage>
      <Stage n="U2" name="Cardul intră în ecranul telefonului" note="Data și legea apar sus, pe ecran, deasupra pașaportului. Rămâne un singur obiect, telefonul ținut în mână, iar mijlocul se eliberează complet.">
        <div className="h5-split"><Left q={q} setQ={setQ} /><div className="h5-right"><Held><AnswerPhone q={q} /></Held></div></div>
      </Stage>
    </SiteLayout>
  );
}
