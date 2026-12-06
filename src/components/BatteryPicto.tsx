// Line pictograms per battery type (24×24, currentColor): lmt = bike, ev = car, industrial = home storage, else phone.
export function BatteryPicto({ id, size = 28 }: { id: string; size?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (id === 'lmt') return <svg {...p}><circle cx="5.5" cy="16.5" r="3.5" /><circle cx="18.5" cy="16.5" r="3.5" /><path d="M5.5 16.5 9 9h6l3.5 7.5M9 9l3 7.5h1.5L15 9M8 6h3" /></svg>;
  if (id === 'ev') return <svg {...p}><path d="M3 15.5V12l2-4.5h10l3.5 4.5H21v3.5h-2" /><path d="M7 15.5h8" /><circle cx="5.5" cy="16" r="2" /><circle cx="16.5" cy="16" r="2" /><path d="m10 9.5-1 2h2l-1 2" /></svg>;
  if (id === 'industrial') return <svg {...p}><path d="M3 11 12 4l9 7" /><path d="M5 9.5V20h14V9.5" /><rect x="9" y="11" width="6" height="7" rx="1" /><path d="M11 10v1M13 10v1M10.5 15.5h3" /></svg>;
  return <svg {...p}><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M10.5 18.5h3" /><path d="m12.5 8-2 3h3l-2 3" /></svg>;
}
