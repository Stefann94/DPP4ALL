// /machete/hero-6 — richer animated backgrounds for the Home hero (same structure, same cheap transform-only animation).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { type CheckerPreset } from './Checker';
import { FlowBg, HeroH3 } from './HeroParts';
import { SiteLayout } from './SiteLayout';
import './heromock.css';
import './hero6.css';

const VARIANTS: [string, string, string, string][] = [
  ['B1', 'Teal închis', 'Fundal teal adânc spre bleumarin, cu lumini mint și cyan care se mișcă. Continuă navbar-ul, arată premium; textul devine alb.', 'h6-teal dark'],
  ['B2', 'Albastru–cyan intens', 'Gradient plin, saturat, de la albastru la cyan, cu pete luminoase în mișcare. Cel mai „viu”; textul alb.', 'h6-vivid dark'],
  ['B3', 'Deschis, dar colorat, cu textură', 'Rămâne luminos, dar culorile sunt mult mai pline, iar o rețea fină de puncte dă textură. Textul rămâne închis.', 'h6-light'],
  ['B4', 'Aurora pe bleumarin', 'Bleumarin aproape negru, cu benzi lungi de lumină cyan și teal care plutesc, plus o rețea fină de puncte. Cel mai tehnic.', 'h6-aurora dark'],
];

export default function HeroMockups6() {
  const [q, setQ] = useState<CheckerPreset>({ cat: 'baterii', sub: 'lmt', role: 'importer', b2c: true });
  return (
    <SiteLayout>
      <div className="hm2-intro"><div className="wrap">
        <p><Link to="/">← Acasă</Link></p>
        <h2>Machete hero: fundaluri animate mai bogate</h2>
        <p className="muted">Aceeași structură, aceeași animație ieftină (se mișcă doar poziția petelor, pe placa video). Diferă doar culorile și textura.</p>
      </div></div>
      {VARIANTS.map(([n, name, note, cls]) => (
        <div key={n}>
          <div className="hm2-label"><div className="wrap"><span>{n}</span><div><b>{name}</b><p>{note}</p></div></div></div>
          <section className={'hm2-hero wide flow h6 ' + cls}><FlowBg /><div className="wrap"><HeroH3 q={q} setQ={setQ} /></div></section>
        </div>
      ))}
    </SiteLayout>
  );
}
