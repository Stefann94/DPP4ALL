// Deadlines (batteries), range derived from the entries. Solid dot = adopted law, dashed = indicative Commission date.
// Labels are packed into lanes above/below the axis so close dates never overlap.
import { useMemo, useState } from 'react';
import { CATEGORIES, TIMELINE } from '../data/regulations';
import { BUILD_DATE, useToday } from '../lib/today';

const FIRST_Y = Number(TIMELINE[0]!.date.slice(0, 4));
const LAST_Y = Number(TIMELINE[TIMELINE.length - 1]!.date.slice(0, 4)) + 1;
const START = new Date(`${FIRST_Y}-06-01`).getTime();
const END = new Date(`${LAST_Y}-06-01`).getTime();
const YEARS = Array.from({ length: LAST_Y - FIRST_Y }, (_, i) => FIRST_Y + 1 + i);
const pos = (iso: string) => ((new Date(iso).getTime() - START) / (END - START)) * 100;
const LANE_H = 66;         // vertical step between lanes (labels are up to ~4 lines)
const MIN_GAP = 12.5;      // % of width two labels in the same lane must keep apart
const LANES = [[-1, 1], [1, 1], [-1, 2], [1, 2], [-1, 3], [1, 3]] as const; // [side, level]

export function Timeline() {
  const [filter, setFilter] = useState<string>('toate');
  const [sel, setSel] = useState<number>(() => Math.max(0, TIMELINE.findIndex(t => t.date >= BUILD_DATE)));
  const cats = useMemo(() => ['toate', ...new Set(TIMELINE.map(t => t.cat))], []);
  const today = useToday();
  const name = (id: string) => (id === 'toate' ? 'Toate' : CATEGORIES.find(c => c.id === id)?.name ?? id);

  const placed = useMemo(() => {
    const last: number[] = LANES.map(() => -Infinity);
    return TIMELINE.map(t => {
      const x = pos(t.date);
      let li = LANES.findIndex((_, i) => x - last[i]! >= MIN_GAP);
      if (li < 0) li = LANES.length - 1;
      last[li] = x;
      const [side, level] = LANES[li]!;
      return { ...t, x, side, level };
    });
  }, []);
  // size the drawing to the lanes actually used
  const up = Math.max(1, ...placed.filter(t => t.side < 0).map(t => t.level));
  const down = Math.max(1, ...placed.filter(t => t.side > 0).map(t => t.level));
  const AXIS = up * LANE_H + 44; // 20px headroom for the "Azi" label
  const height = AXIS + 30 + down * LANE_H;
  const top = (t: { side: number; level: number }) => (t.side < 0 ? AXIS - 16 - t.level * LANE_H : AXIS + 30 + (t.level - 1) * LANE_H);
  const hasInd = TIMELINE.some(t => !t.firm);
  const s = TIMELINE[sel]!;
  const sCat = CATEGORIES.find(c => c.id === s.cat);
  const sOb = sCat?.obligations.find(o => o.date === s.date);
  const lbl = (t: { firm: boolean; date: string }) => (t.firm ? t.date.split('-').reverse().join('.') : '~' + t.date.slice(0, 4));

  return (
    <div>
      {cats.length > 2 && <div className="s-tl-filters" role="group" aria-label="Filtru categorie">
        {cats.map(c => <button key={c} className={'chip' + (filter === c ? ' on' : '')} onClick={() => setFilter(c)}>{name(c)}</button>)}
      </div>}
      <div className="s-tl">
        <div className="s-tl-inner" style={{ height }}>
          <div className="s-tl-axis" style={{ top: AXIS }} />
          {YEARS.map(y => (
            <div key={y}><div className="s-tl-tick" style={{ left: `${pos(`${y}-01-01`)}%`, top: AXIS - 6 }} /><div className="s-tl-year" style={{ left: `${pos(`${y}-01-01`)}%`, top: AXIS + 8 }}>{y}</div></div>
          ))}
          <div className="s-tl-today" style={{ left: `${pos(today)}%`, top: 22, bottom: 10 }}><span>Azi</span></div>
          {placed.map((t, i) => {
            const dim = filter !== 'toate' && t.cat !== filter;
            const tTop = top(t);
            const lineTop = t.side < 0 ? tTop + 30 : AXIS;
            const lineH = t.side < 0 ? AXIS - (tTop + 30) : tTop - AXIS;
            return (
              <div key={t.label} style={{ opacity: dim ? 0.22 : 1 }}>
                <div aria-hidden="true" style={{ position: 'absolute', left: `${t.x}%`, top: lineTop, height: lineH, borderLeft: `1px ${t.firm ? 'solid' : 'dashed'} var(--line-strong)` }} />
                <span aria-hidden="true" className={'s-tl-dotabs' + (t.firm ? '' : ' ind') + (sel === i ? ' on' : '')} style={{ left: `${t.x}%`, top: AXIS }} />
                <button className={'s-tl-pt' + (t.firm ? '' : ' ind')} style={{ left: `${t.x}%`, top: tTop }} onClick={() => setSel(i)} aria-pressed={sel === i} aria-label={`${t.label}, ${t.firm ? 'lege adoptată' : 'indicativ'}`}>
                  <span className={'lbl' + (sel === i ? ' on' : '')}><b>{lbl(t)}</b>{t.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
      {hasInd && <div className="s-tl-legend"><span><i />Lege adoptată (dată fermă)</span><span><i className="dash" />Indicativ: act delegat neadoptat</span></div>}
      <div className="s-card" style={{ marginTop: 18 }}>
        <div className="row between"><b style={{ fontFamily: 'var(--fh)', fontSize: 17 }}>{s.label}</b><span className={'stag ' + (s.firm ? 'adopted' : 'indicative')}>{s.firm ? 'Lege adoptată · ' + lbl(s) : 'Indicativ · ' + lbl(s)}</span></div>
        {sOb ? <p>{sOb.detail} <a href={sOb.url} target="_blank" rel="noreferrer">{sOb.law}</a></p> : <p>Registrul UE în care se înregistrează pașapoartele funcționează din 20.07.2026. Bateriile pot fi înregistrate după ce Comisia publică catalogul de date.</p>}
      </div>
    </div>
  );
}
