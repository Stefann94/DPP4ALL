// Home hero (chosen 07.12.2026 from /machete/hero-europa: variant 7 on background O).
// A home battery photo with our QR label, the phone showing its passport, on a real room photo (palm right, leaves bottom-left).
// Static: no animation. The battery shows its brand wordmark, enlarged (public/hero/baterie-tesla.*); the phone thumbnail is cropped on it.
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui';
import { IPhone } from '../components/IPhone';
import { QrCode } from '../components/Qr';
import './herowall.css';

const DEMO = 'https://dpp4all.eu/01/09506000134352/21/SN000187';
const IMG = '/hero/baterie-tesla.webp';
const ROWS: [string, string][] = [['Producător', 'Exemplu SRL'], ['Chimie', 'Litiu-ion NMC'], ['Energie', '13,5 kWh'], ['Durată de viață', '10 ani']];

function Arrow() {
  return <svg viewBox="0 0 16 16" width="17" height="17" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function PhonePass() {
  return (
    <IPhone className="hm2-iphone" width="100%" url="dpp4all.eu">
      <div className="pp-top"><b>DPP4ALL</b><span>Pașaportul bateriei</span></div>
      <div className="pp-hero"><span className="pp-pic hw-pic"><img src={IMG} alt="" draggable={false} /></span><div><b>Baterie de casă 13,5 kWh</b><small>Serie PW-2207</small></div></div>
      <div className="pp-chips"><span>Reg. (UE) 2023/1542</span></div>
      <div className="pp-rows">{ROWS.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}<div><span>Stare (SoH)</span><em><Icon name="lock" size={11} />Restricționat</em></div></div>
      <div className="pp-docs"><small>Documente</small><span><Icon name="doc" size={12} />Declarația UE de conformitate</span><span><Icon name="recycle" size={12} />Unde predați bateria uzată</span></div>
    </IPhone>
  );
}

export function HeroWall() {
  return (
    <section className="hw">
      <div className="hw-bg" aria-hidden="true" />
      <div className="hw-wrap">
        <div className="hw-split">
          <div className="hw-copy">
            <h1>Pașaportul bateriilor importate</h1>
            <p>Îl creați din documentele pe care le aveți deja.</p>
            <div className="hw-acts">
              <Link className="hw-cta" to="/inregistrare">Creează pașaportul <Arrow /></Link>
              <a className="hw-demo" href="#demo">Vezi un pașaport demo →</a>
            </div>
          </div>
          <div className="hw-stage">
            <div className="hw-floor" aria-hidden="true" />
            <div className="hw-bat" role="img" aria-label="Baterie de casă cu eticheta QR a pașaportului">
              <img src={IMG} alt="" width={782} height={1394} draggable={false} fetchPriority="high" />
              <div className="hw-lab">
                <QrCode value={DEMO} size={110} />
                <div><b>Pașaportul bateriei</b><span>Scanați codul QR</span><small>dpp4all.eu</small></div>
              </div>
            </div>
            <div className="hw-tag"><i />Baterie de casă · 13,5 kWh</div>
            <svg className="hw-link" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M39.5 69.5 L46.5 61" vectorEffect="non-scaling-stroke" /></svg>
            <div className="hw-phone"><PhonePass /></div>
          </div>
        </div>
        <ul className="hw-facts">
          <li><span><b>Regulamentul (UE) 2023/1542</b>, art. 77</span></li>
          <li><span>Standardele din Jurnalul Oficial: <b>EN 18216, EN 18219–18223</b></span></li>
          <li><span>Voi aprobați fiecare valoare, <b>înainte de publicare</b></span></li>
        </ul>
      </div>
    </section>
  );
}
