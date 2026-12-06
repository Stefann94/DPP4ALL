// /machete/hero-europa — trei direcții noi pentru hero, pe tot ecranul, cu navbar-ul real.
// 1 „Pagina de pașaport” (document oficial: ghioșe, MRZ, ștampila cu data) · 2 „Bateria, de aproape” (fundal închis, produsul mare)
// 3 „Din documente, în pașaport” (procesul: valorile din PDF ajung în pașaport, cu sursa lor). Totul e static, desenat în cod.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { BatteryProduct } from '../components/BatteryProduct';
import { QrCode } from '../components/Qr';
import { Icon } from '../components/ui';
import { IPhone } from '../components/IPhone';
import { SiteLayout } from './SiteLayout';
import './heromock.css';
import './heroeu.css';

const DEMO = 'https://dpp4all.eu/01/09506000134352/21/SN000187';

/* ---------- ghioșe (liniile fine de pe pașapoarte și bancnote), calculate o dată ---------- */
const f1 = (n: number) => Math.round(n * 10) / 10;
function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : a; }
function rosette(R: number, r: number, d: number, steps = 900) {
  const k = (R - r) / r;
  const turns = r / gcd(R, r);
  let p = '';
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns;
    const x = (R - r) * Math.cos(t) + d * Math.cos(k * t);
    const y = (R - r) * Math.sin(t) - d * Math.sin(k * t);
    p += (i ? 'L' : 'M') + f1(x) + ' ' + f1(y);
  }
  return p + 'Z';
}
function waves(w: number, h: number, n: number, amp: number, len: number, phase: number) {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const base = (h / (n - 1)) * i;
    let p = '';
    for (let x = 0; x <= w; x += 12) {
      const y = base + amp * Math.sin((x / len) * Math.PI * 2 + phase + i * 0.32) + amp * 0.35 * Math.sin((x / (len * 2.7)) * Math.PI * 2 + i * 0.11);
      p += (x ? 'L' : 'M') + x + ' ' + f1(y);
    }
    out.push(p);
  }
  return out;
}
const ROS = [rosette(120, 45, 70), rosette(120, 45, 52), rosette(120, 40, 88, 700)];
const WAVES_A = waves(1200, 900, 34, 18, 260, 0);
const WAVES_B = waves(1200, 900, 34, 18, 260, Math.PI);

function Guilloche({ className = '' }: { className?: string }) {
  return (
    <svg className={'hx-gui ' + className} viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" strokeWidth=".7">
        {WAVES_A.map((d, i) => <path key={'a' + i} d={d} stroke="var(--g1)" />)}
        {WAVES_B.map((d, i) => <path key={'b' + i} d={d} stroke="var(--g2)" />)}
      </g>
      <g fill="none" strokeWidth=".6" transform="translate(860 430) scale(2.2)">
        {ROS.map((d, i) => <path key={i} d={d} stroke={i === 1 ? 'var(--g2)' : 'var(--g1)'} />)}
      </g>
    </svg>
  );
}

/* ---------- datele bateriei din machete ---------- */
const FIELDS: [string, string, string][] = [
  ['Tip', 'Category', 'Transport ușor (LMT)'],
  ['Model', 'Model', 'VX-48 · 14 Ah'],
  ['Producător', 'Manufacturer', 'Shenzhen Cell Co.'],
  ['Chimie', 'Chemistry', 'Li-ion NMC'],
  ['Energie', 'Energy', '672 Wh · 48 V'],
  ['Masă', 'Weight', '3,9 kg'],
  ['Fabricată', 'Manufactured', '04.2026 · CN'],
  ['Importator', 'Importer', 'Firma dvs. SRL · RO'],
];
const mrz = (s: string) => (s + '<'.repeat(44)).slice(0, 44);
const MRZ1 = mrz('BP<EUVX48<14AH<<LI<ION<NMC');
const MRZ2 = mrz('SN0001874CHN2604<<<<<<<<<<<<<<<<<<<<<RO').slice(0, 42) + '06';

function Arrow() {
  return <svg viewBox="0 0 16 16" width="17" height="17" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Copy({ title, sub }: { title: ReactNode; sub: string }) {
  return (
    <div className="hx-copy">
      <h1>{title}</h1>
      <p>{sub}</p>
      <div className="hx-acts">
        <a href="#" className="hx-cta" onClick={e => e.preventDefault()}>Creează pașaportul <Arrow /></a>
        <a href="#" className="hx-demo" onClick={e => e.preventDefault()}>Vezi un pașaport demo →</a>
      </div>
    </div>
  );
}
function Facts() {
  return (
    <ul className="hx-facts">
      <li><span><b>Regulamentul (UE) 2023/1542</b>, art. 77</span></li>
      <li><span>Standardele din Jurnalul Oficial: <b>EN 18216, EN 18219–18223</b></span></li>
      <li><span>Voi aprobați fiecare valoare, <b>înainte de publicare</b></span></li>
    </ul>
  );
}

/* ---------- 1 · pagina de pașaport ---------- */
function Stamp() {
  return (
    <svg className="hx-stamp" viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="hxring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" /></defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fontSize="15.5" fontWeight="700" letterSpacing="3.2" fill="currentColor"><textPath href="#hxring">OBLIGATORIU ÎN UE · BATTERY PASSPORT ·</textPath></text>
      <text x="100" y="94" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="2" fill="currentColor">DIN</text>
      <text x="100" y="118" textAnchor="middle" fontSize="23" fontWeight="800" fill="currentColor">18.02.2027</text>
    </svg>
  );
}
function PassportPage() {
  return (
    <div className="hx-page" role="img" aria-label="Pagina de date a pașaportului unei baterii e-bike">
      <Guilloche className="in" />
      <span className="hx-holo" aria-hidden="true" />
      <header>
        <div><b>PAȘAPORTUL BATERIEI</b><i>Battery passport · Passeport de batterie · Batteriepass</i></div>
        <div className="r"><b>Nr. SN-000187</b><i>Reg. (UE) 2023/1542</i></div>
      </header>
      <div className="hx-pgrid">
        <figure className="hx-photo"><BatteryProduct id="lmt" /><figcaption>Fotografia produsului</figcaption></figure>
        <dl>
          {FIELDS.map(([ro, en, v]) => <div key={ro}><dt>{ro} <i>/ {en}</i></dt><dd>{v}</dd></div>)}
        </dl>
        <div className="hx-qr"><QrCode value={DEMO} size={150} /><small>Scanați pentru pașaport</small></div>
      </div>
      <div className="hx-mrz" aria-hidden="true"><span>{MRZ1}</span><span>{MRZ2}</span></div>
      <Stamp />
    </div>
  );
}
function V1() {
  return (
    <section className="hx hx-v1">
      <Guilloche className="bg" />
      <div className="hx-wrap">
        <div className="hx-split">
          <Copy title="Pașaportul bateriilor importate" sub="Îl creați din documentele pe care le aveți deja." />
          <div className="hx-stage1"><PassportPage /></div>
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- 2 · bateria, de aproape (închis) ---------- */
function Battery() {
  return (
    <div className="hx-bat" role="img" aria-label="Baterie e-bike cu eticheta QR a pașaportului">
      <div className="hx-batbody">
        <i className="cap l"><i className="lock" /></i>
        <i className="cap r"><i className="pins"><i /><i /></i></i>
        <i className="hl" />
        <i className="rail" />
        <div className="hx-label">
          <QrCode value={DEMO} size={120} />
          <div><b>VX-48</b><span>48 V · 14 Ah · 672 Wh</span><span>Li-ion NMC</span><small>dpp4all.eu</small></div>
        </div>
        <i className="leds"><i className="lvl" /><i /><i /><i /><i className="off" /></i>
      </div>
    </div>
  );
}
function V2() {
  return (
    <section className="hx hx-v2">
      <div className="hx-wrap">
        <div className="hx-split">
          <Copy title="Pașaportul bateriilor importate" sub="Îl creați din documentele pe care le aveți deja." />
          <div className="hx-stage2">
            <div className="hx-floor" aria-hidden="true" />
            <Battery />
            <svg className="hx-link" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M47.5 55.5 L64 43.6" vectorEffect="non-scaling-stroke" /></svg>
            <div className="hx-scan">
              <div className="h"><b>Pașaportul bateriei</b><span>Publicat</span></div>
              {FIELDS.slice(1, 6).map(([ro, , v]) => <div key={ro} className="row"><span>{ro}</span><b>{v}</b></div>)}
              <small>Obligatoriu din 18.02.2027 · Reg. (UE) 2023/1542</small>
            </div>
          </div>
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- 4, 5, 6 · baterie ușor de recunoscut + telefonul, pe fundal luminos ---------- */
function Lab() {
  return (
    <div className="hx-lab">
      <QrCode value={DEMO} size={110} />
      <div><b>Pașaportul bateriei</b><span>Scanați codul QR</span><small>dpp4all.eu</small></div>
    </div>
  );
}
/** Poze reale (Wikimedia Commons, CC BY-SA 4.0), decupate; sigla de pe acumulator e acoperită de eticheta noastră. */
const REAL = {
  box: { img: '/hero/baterie-cutie.webp', name: 'Acumulator litiu 48 V', serial: 'Serie BX-0418', tag: 'Acumulator litiu · 48 V · 10 kWh',
    credit: 'Foto: MaximKhabur, Wikimedia Commons, CC BY-SA 4.0',
    rows: [['Producător', 'Shenzhen Cell Co.'], ['Chimie', 'LiFePO4 (LFP)'], ['Energie', '10,24 kWh'], ['Durată de viață', '4.000 cicluri']] },
  wall: { img: '/hero/baterie-casa.webp', name: 'Baterie de casă, 3 module', serial: 'Serie HS-0932', tag: 'Baterie de casă, pentru panouri solare · 15 kWh',
    credit: 'Foto: Be83084594, Wikimedia Commons, CC BY-SA 4.0',
    rows: [['Producător', 'Dongguan Energy'], ['Chimie', 'LiFePO4 (LFP)'], ['Energie', '15,36 kWh'], ['Durată de viață', '6.000 cicluri']] },
  perete: { img: '/hero/baterie-perete.webp', name: 'Baterie de casă 13,5 kWh', serial: 'Serie PW-2207', tag: 'Baterie de casă · 13,5 kWh',
    credit: '',
    rows: [['Producător', 'Exemplu SRL'], ['Chimie', 'Litiu-ion NMC'], ['Energie', '13,5 kWh'], ['Durată de viață', '10 ani']] },
} as const;
type Obj = keyof typeof REAL;
function RealBattery({ obj }: { obj: Obj }) {
  return (
    <div className={'hx-obj real ' + obj} role="img" aria-label={REAL[obj].tag}>
      <img src={REAL[obj].img} alt="" draggable={false} />
      <Lab />
    </div>
  );
}
function PhonePass({ obj }: { obj: Obj }) {
  const d = REAL[obj];
  return (
    <IPhone className="hm2-iphone" width="100%" url="dpp4all.eu">
      <div className="pp-top"><b>DPP4ALL</b><span>Pașaportul bateriei</span></div>
      <div className="pp-hero"><span className="pp-pic hx-pic"><img src={d.img} alt="" draggable={false} /></span><div><b>{d.name}</b><small>{d.serial}</small></div></div>
      <div className="pp-chips"><span>Reg. (UE) 2023/1542</span></div>
      <div className="pp-rows">{d.rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}<div><span>Stare (SoH)</span><em><Icon name="lock" size={11} />Restricționat</em></div></div>
      <div className="pp-docs"><small>Documente</small><span><Icon name="doc" size={12} />Declarația UE de conformitate</span><span><Icon name="recycle" size={12} />Unde predați bateria uzată</span></div>
    </IPhone>
  );
}
type Tone = 'studio' | 'mint' | 'ghiose' | 'fd' | 'fe' | 'ff' | 'fg' | 'fh' | 'fi' | 'fj' | 'fk' | 'fl' | 'fm' | 'fn' | 'fo';
function VLight({ tone, obj }: { tone: Tone; obj: Obj }) {
  return (
    <section className={'hx hx-vl ' + tone}>
      {tone === 'ghiose' && <Guilloche className="bg" />}
      {tone.startsWith('f') && <div className="hx-pbg" style={{ backgroundImage: `url(/hero/fundal-${tone[1]}.webp)` }} aria-hidden="true" />}
      <div className="hx-wrap">
        <div className="hx-split">
          <Copy title="Pașaportul bateriilor importate" sub="Îl creați din documentele pe care le aveți deja." />
          <div className={'hx-stagel ' + obj}>
            <div className="hx-floor" aria-hidden="true" />
            <RealBattery obj={obj} />
            <div className="hx-tag"><i />{REAL[obj].tag}</div>
            {REAL[obj].credit && <small className="hx-credit">{REAL[obj].credit}</small>}
            <svg className="hx-link" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={obj === 'box' ? 'M35.5 60 L69.5 41' : obj === 'wall' ? 'M37.5 53 L69.5 41' : 'M39.5 69.5 L46.5 61'} vectorEffect="non-scaling-stroke" /></svg>
            <div className="hx-phone"><PhonePass obj={obj} /></div>
          </div>
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- 3 · din documente, în pașaport ---------- */
type Src = 'doc' | 'un' | 'ft';
const SRC: Record<Src, string> = { doc: 'Declarația UE', un: 'UN 38.3', ft: 'Fișa tehnică' };
const PULL: [string, string, Src][] = [
  ['Model', 'VX-48 · 14 Ah', 'doc'],
  ['Chimie', 'Li-ion NMC', 'doc'],
  ['Energie', '672 Wh · 48 V', 'ft'],
  ['Masă', '3,9 kg', 'ft'],
  ['Teste transport', 'UN 38.3 · T1–T8 trecute', 'un'],
];
function Bars({ n, w = [92, 78, 86, 64] }: { n: number; w?: number[] }) {
  return <>{Array.from({ length: n }, (_, i) => <i key={i} className="bar" style={{ width: w[i % w.length] + '%' }} />)}</>;
}
function V3() {
  const stage = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  const [wires, setWires] = useState<{ d: string; x: number; y: number }[]>([]);
  const W = 960, H = 640;
  useLayoutEffect(() => {
    const el = box.current; if (!el) return;
    const fit = () => setK(Math.min(el.clientWidth / W, el.clientHeight / H, 1.35));
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const s = stage.current; if (!s) return;
    const r0 = s.getBoundingClientRect();
    const out: { d: string; x: number; y: number }[] = [];
    PULL.forEach((_, i) => {
      const a = s.querySelector(`[data-from="${i}"]`)?.getBoundingClientRect();
      const b = s.querySelector(`[data-to="${i}"]`)?.getBoundingClientRect();
      if (!a || !b) return;
      const x1 = (a.right - r0.left) / k + 4, y1 = (a.top + a.height / 2 - r0.top) / k;
      const x2 = (b.left - r0.left) / k - 2, y2 = (b.top + b.height / 2 - r0.top) / k;
      const mx = (x1 + x2) / 2;
      out.push({ d: `M${f1(x1)} ${f1(y1)}C${f1(mx)} ${f1(y1)} ${f1(mx)} ${f1(y2)} ${f1(x2)} ${f1(y2)}`, x: f1(x1), y: f1(y1) });
    });
    setWires(out);
  }, [k]);
  const hl = (i: number, txt: string) => <mark data-from={i}>{txt}</mark>;
  return (
    <section className="hx hx-v3">
      <div className="hx-wrap">
        <div className="hx-split">
          <Copy title="Pașaportul bateriei, din documentele ei" sub="Noi extragem datele, voi aprobați fiecare valoare." />
          <div className="hx-box3" ref={box}>
            <div className="hx-stage3" ref={stage} style={{ width: W, height: H, '--k': k } as CSSProperties}>
              <div className="hx-doc d1">
                <div className="t"><span>PDF</span>Declarația UE de conformitate.pdf</div>
                <h4>EU Declaration of Conformity</h4>
                <Bars n={2} />
                <p>Model: {hl(0, 'VX-48, 48 V 14 Ah')}</p>
                <p>Chemistry: {hl(1, 'Li-ion NMC')}</p>
                <Bars n={2} w={[88, 60]} />
                <p className="reg">Regulation (EU) 2023/1542</p>
                <i className="sig" />
              </div>
              <div className="hx-doc d3"><div className="t"><span>PDF</span>Fișa tehnică.pdf</div><Bars n={2} /><p>Energie nominală: {hl(2, '672 Wh')}</p><p>Masă: {hl(3, '3,9 kg')}</p><Bars n={2} w={[80, 52]} /></div>
              <div className="hx-doc d2"><div className="t"><span>PDF</span>UN 38.3 Test Summary.pdf</div><Bars n={1} /><p>Tests T1–T8: {hl(4, 'PASS')}</p><Bars n={1} w={[70]} /></div>
              <svg className="hx-wires" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                {wires.map((w, i) => <g key={i}><path d={w.d} /><circle r="3.5" cx={w.x} cy={w.y} /></g>)}
              </svg>
              <div className="hx-pass">
                <div className="h"><span className="ic"><BatteryProduct id="lmt" /></span><div><b>Pașaportul bateriei</b><small>Baterie e-bike VX-48 · SN-000187</small></div></div>
                {PULL.map(([l, v, s], i) => (
                  <div key={l} className="row" data-to={i}>
                    <span className="l">{l}</span><b>{v}</b>
                    <span className="src">{SRC[s]}</span>
                    <span className="ok" title="Aprobat"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6l4.5-5" /></svg></span>
                  </div>
                ))}
                <div className="foot"><span>5 din 5 valori aprobate</span><b>Publică →</b></div>
              </div>
            </div>
          </div>
        </div>
        <Facts />
      </div>
    </section>
  );
}

/* ---------- pagina de machete ---------- */
const N: [string, string][] = [
  ['Pagina de pașaport', 'Hero-ul arată chiar pagina de date a pașaportului: ghioșe fine, cod MRZ, ștampila cu data. Deschis, static.'],
  ['Bateria, de aproape', 'Fundal închis, bateria mare cu eticheta QR, iar pașaportul apare lângă ea. Aici intră poza generată (prompt 1).'],
  ['Din documente, în pașaport', 'Arată procesul: valorile din PDF-uri ajung în pașaport, fiecare cu sursa ei, iar voi le aprobați.'],
  ['Acumulator real + telefon, alb', 'Poză reală de acumulator litiu, decupată, cu eticheta QR peste sigla producătorului; aceeași poză în pașaportul din telefon.'],
  ['Acumulator real + telefon, mint', 'Ca 4, pe fundal în culorile mărcii (mint–teal deschis).'],
  ['Baterie de casă reală + telefon, alb', 'Poză reală: baterie de casă pentru panouri solare, din 3 module albe.'],
  ['Baterie de perete (poza ta) + telefon', 'Poza descărcată de tine (Designer 18), în hero și în pașaportul din telefon.'],
];
const BGS: [Tone, string, string][] = [
  ['studio', 'A', 'Alb de studio, cu o lumină fină în spatele obiectelor'],
  ['mint', 'B', 'Mint–teal deschis, culorile mărcii'],
  ['ghiose', 'C', 'Alb cu ghioșe fine (liniile de pe pașapoarte), în dreapta'],
  ['fd', 'D', 'Poză reală: perete alb cu o rază de soare (Pexels, Elle Hughes)'],
  ['fe', 'E', 'Poză reală: umbră moale de fereastră pe perete gri-alb (Pexels)'],
  ['ff', 'F', 'Poză reală: lumină prin jaluzele pe perete alb (Pexels)'],
  ['fg', 'G', 'Poză reală: tencuială fină, deschisă, fără umbre (Pexels)'],
  ['fh', 'H', 'Poză reală: umbre de fereastră și o plantă pe perete (Pexels, Berna Elif)'],
  ['fi', 'I', 'H mai blând: umbrele ferestrei mai șterse, planta neatinsă'],
  ['fj', 'J', 'H și mai blând: umbre difuze, ca prin perdea'],
  ['fk', 'K', 'H foarte blând: doar o urmă de lumină'],
  ['fl', 'L', 'Poză reală: palmier lângă perdele albe, lumină moale, oglindită ca palmierul să stea în spatele bateriei (Pexels)'],
  ['fm', 'M', 'H mai puțin alb, cu umbra moale a unei plante cu frunze lungi în dreapta sus'],
  ['fn', 'N', 'H mai puțin alb, cu umbra unor frunze în dreapta sus'],
  ['fo', 'O', 'L cu plantele pe margini: palmierul în dreapta, frunze lungi în stânga jos, mijlocul liber'],
];
export default function HeroMockupsEU() {
  const [v, setV] = useState(() => Math.min(7, Math.max(1, Number(new URLSearchParams(location.search).get('v')) || 1)));
  const [bg, setBg] = useState<Tone>(() => { const f = new URLSearchParams(location.search).get('f'); return (['mint', 'ghiose', 'fd', 'fe', 'ff', 'fg', 'fh', 'fi', 'fj', 'fk', 'fl', 'fm', 'fn', 'fo'] as string[]).includes(f ?? '') ? f as Tone : 'studio'; });
  useEffect(() => { history.replaceState(null, '', `?v=${v}` + (v >= 4 ? `&f=${bg}` : '')); }, [v, bg]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') setV(x => (x % 7) + 1); if (e.key === 'ArrowLeft') setV(x => ((x + 5) % 7) + 1); };
    addEventListener('keydown', on); return () => removeEventListener('keydown', on);
  }, []);
  useLayoutEffect(() => {
    const set = () => { const h = document.querySelector('.s-header')?.getBoundingClientRect().height; if (h) document.documentElement.style.setProperty('--hx-top', h + 'px'); };
    set(); addEventListener('resize', set); return () => removeEventListener('resize', set);
  }, []);
  return (
    <SiteLayout>
      {v === 1 ? <V1 /> : v === 2 ? <V2 /> : v === 3 ? <V3 /> : <VLight tone={v === 5 ? 'mint' : bg} obj={v === 7 ? 'perete' : v === 6 ? 'wall' : 'box'} />}
      <div className="hx-bar">
        {N.map(([n, d], i) => <button key={n} type="button" title={d} className={v === i + 1 ? 'on' : ''} onClick={() => setV(i + 1)}>{i + 1}</button>)}
        {v >= 4 && <><i />{BGS.map(([k, l, d]) => <button key={k} type="button" title={d} className={bg === k && v !== 5 ? 'on' : ''} onClick={() => { setBg(k); if (v === 5) setV(4); }}>{l}</button>)}</>}
        <span>{N[v - 1]![0]}{v >= 4 && v !== 5 ? ' · fundal ' + BGS.find(b => b[0] === bg)![1] : ''}</span>
      </div>
    </SiteLayout>
  );
}
