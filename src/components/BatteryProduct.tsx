// Product-style renders per battery type (SVG with studio-like shading), used as the "photo" in phone passports.
// lmt = e-bike frame battery, ev = EV battery pack, industrial = home storage unit, else = power-tool battery.
import { useId } from 'react';

export function BatteryProduct({ id }: { id: string }) {
  const u = useId().replace(/:/g, '');
  const g = (n: string) => `${n}${u}`;
  const shadow = (cy: number, rx: number) => <ellipse cx="50" cy={cy} rx={rx} ry="4.5" fill={`url(#${g('sh')})`} />;
  const common = (
    <>
      <radialGradient id={g('sh')}><stop offset="0" stopColor="#0d1b2a" stopOpacity=".38" /><stop offset="1" stopColor="#0d1b2a" stopOpacity="0" /></radialGradient>
      <linearGradient id={g('hl')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
    </>
  );

  if (id === 'lmt') return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>{common}
        <linearGradient id={g('b')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#555b63" /><stop offset=".42" stopColor="#262a30" /><stop offset="1" stopColor="#101215" /></linearGradient>
        <linearGradient id={g('cap')} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2e3338" /><stop offset="1" stopColor="#3c424a" /></linearGradient>
      </defs>
      {shadow(80, 38)}
      <g transform="rotate(-20 50 52)">
        <rect x="10" y="38" width="80" height="26" rx="12" fill={`url(#${g('b')})`} />
        <rect x="10" y="38" width="15" height="26" rx="10" fill={`url(#${g('cap')})`} />
        <rect x="15" y="40.5" width="70" height="7" rx="3.5" fill={`url(#${g('hl')})`} />
        <rect x="27" y="58.5" width="58" height="2.2" rx="1.1" fill="#0e7c86" />
        <circle cx="17.5" cy="51" r="3.4" fill="#1a1d21" stroke="#6b727b" strokeWidth=".8" />
        <rect x="16.9" y="49" width="1.2" height="4" rx=".5" fill="#8b929a" />
        <text x="33" y="53.2" fontSize="5.2" fontWeight="700" letterSpacing="1.1" fill="#d5dae0" fontFamily="Arial, sans-serif">VOLTARIA</text>
        {[0, 1, 2, 3].map(i => <circle key={i} cx={69 + i * 4.2} cy="51" r="1.25" fill={i < 3 ? '#34d399' : '#3a4048'} />)}
      </g>
    </svg>
  );

  if (id === 'ev') return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>{common}
        <linearGradient id={g('top')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9d2da" /><stop offset="1" stopColor="#8f9ba6" /></linearGradient>
        <linearGradient id={g('l')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6873" /><stop offset="1" stopColor="#3b444d" /></linearGradient>
        <linearGradient id={g('r')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#77838e" /><stop offset="1" stopColor="#4d5761" /></linearGradient>
      </defs>
      {shadow(78, 42)}
      <polygon points="8,46 52,31 93,45 49,60" fill={`url(#${g('top')})`} />
      <polygon points="8,46 49,60 49,73 8,59" fill={`url(#${g('l')})`} />
      <polygon points="49,60 93,45 93,58 49,73" fill={`url(#${g('r')})`} />
      {[0, 1, 2, 3].map(i => <line key={i} x1={18 + i * 9.5} y1={46.8 - i * 3.3 + 3.3} x2={59 + i * 9.5 - 9.5} y2={60.6 - i * 3.3} stroke="#7d8994" strokeWidth=".7" opacity=".8" />)}
      <polygon points="8,46 52,31 93,45 49,60" fill="none" stroke="#e4e9ee" strokeWidth=".6" />
      <rect x="75" y="51" width="8" height="4.5" rx="1" transform="skewY(-18) translate(0 24)" fill="#f97316" />
      <polygon points="30,52 42,48 44,49 32,53" fill="#0e7c86" opacity=".9" />
    </svg>
  );

  if (id === 'industrial') return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>{common}
        <linearGradient id={g('f')} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset=".75" stopColor="#eef1f4" /><stop offset="1" stopColor="#cfd6dc" /></linearGradient>
        <linearGradient id={g('led')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5eead4" /><stop offset="1" stopColor="#0e7c86" /></linearGradient>
      </defs>
      {shadow(87, 24)}
      <rect x="28" y="10" width="44" height="76" rx="7" fill={`url(#${g('f')})`} stroke="#c8d0d7" strokeWidth=".8" />
      <rect x="31" y="13" width="38" height="12" rx="4" fill={`url(#${g('hl')})`} />
      <rect x="47.6" y="30" width="4.8" height="30" rx="2.4" fill={`url(#${g('led')})`} />
      <rect x="45.5" y="28" width="9" height="34" rx="4.5" fill="#5eead4" opacity=".14" />
      <text x="50" y="74" textAnchor="middle" fontSize="4.2" fontWeight="700" letterSpacing=".8" fill="#8a96a1" fontFamily="Arial, sans-serif">VOLTARIA</text>
    </svg>
  );

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>{common}
        <linearGradient id={g('bd')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d434a" /><stop offset="1" stopColor="#111316" /></linearGradient>
        <linearGradient id={g('tp')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14a3ad" /><stop offset="1" stopColor="#0b6870" /></linearGradient>
      </defs>
      {shadow(81, 33)}
      <path d="M20 52 Q20 46 26 46 H74 Q80 46 80 52 V72 Q80 78 74 78 H26 Q20 78 20 72 Z" fill={`url(#${g('bd')})`} />
      <path d="M28 30 Q28 26 32 26 H68 Q72 26 72 30 V46 H28 Z" fill={`url(#${g('tp')})`} />
      <rect x="33" y="29" width="34" height="4" rx="2" fill={`url(#${g('hl')})`} />
      <rect x="36" y="36" width="28" height="3" rx="1.2" fill="#0a5a61" />
      <rect x="24" y="49" width="52" height="5" rx="2.5" fill={`url(#${g('hl')})`} opacity=".6" />
      {[0, 1, 2].map(i => <circle key={i} cx={58 + i * 4.5} cy="64" r="1.3" fill={i < 2 ? '#34d399' : '#3a4048'} />)}
      <rect x="27" y="61" width="8" height="5" rx="1.5" fill="#2a2f35" stroke="#5a6169" strokeWidth=".6" />
      <text x="40" y="74" fontSize="4.6" fontWeight="700" fill="#cfd5db" fontFamily="Arial, sans-serif">18V</text>
    </svg>
  );
}
