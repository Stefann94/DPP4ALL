// Realistic iPhone frame (iPhone 15 proportions, 393×852 pt): titanium band, side buttons, Dynamic Island,
// iOS status bar, Safari bottom address bar and home indicator. Everything scales with the width (container units).
import type { ReactNode } from 'react';
import './iphone.css';

function StatusIcons() {
  return (
    <span className="ip-icons" aria-hidden="true">
      <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".7" /><rect x="5" y="5.5" width="3" height="6.5" rx=".7" /><rect x="10" y="3" width="3" height="9" rx=".7" /><rect x="15" y="0" width="3" height="12" rx=".7" /></svg>
      <svg viewBox="0 0 16 12"><path d="M8 11.6 5.6 9.2a3.4 3.4 0 0 1 4.8 0z" /><path d="M3.6 7.2a6.2 6.2 0 0 1 8.8 0l-1.3 1.3a4.4 4.4 0 0 0-6.2 0z" /><path d="M1.5 5.1a9.2 9.2 0 0 1 13 0l-1.3 1.3a7.4 7.4 0 0 0-10.4 0z" /></svg>
      <svg viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="17" height="9" rx="2" /><path d="M25 4.5v4a2 2 0 0 0 0-4z" opacity=".45" /></svg>
    </span>
  );
}

export function IPhone({ children, url = 'dpp4all.eu', width = 220, className = '' }: { children: ReactNode; url?: string; width?: number | string; className?: string }) {
  return (
    <div className={'ip ' + className} style={{ width }} role="img" aria-label="Telefon care afișează o pagină web" draggable={false} onDragStart={e => e.preventDefault()}>
      <span className="ip-btn action" /><span className="ip-btn vol-up" /><span className="ip-btn vol-down" /><span className="ip-btn power" />
      <div className="ip-bezel">
        <div className="ip-screen">
          <div className="ip-status"><span className="ip-time">9:41</span><span className="ip-island" /><StatusIcons /></div>
          <div className="ip-page">{children}</div>
          <div className="ip-safari">
            <div className="ip-url"><span className="aa">ᴀA</span><span className="host"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M2 5V3.6a3 3 0 0 1 6 0V5" fill="none" stroke="currentColor" strokeWidth="1.3" /><rect x="1" y="5" width="8" height="6.5" rx="1.4" /></svg>{url}</span><svg className="rl" viewBox="0 0 12 12" aria-hidden="true"><path d="M10 6a4 4 0 1 1-1.2-2.85M10 1.5v2.8H7.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg></div>
            <div className="ip-tools" aria-hidden="true">
              <svg viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" /></svg>
              <svg viewBox="0 0 12 20" className="off"><path d="m2 2 8 8-8 8" /></svg>
              <svg viewBox="0 0 18 22"><path d="M9 14V2M5 5.5 9 1.5l4 4M4 9H2.5v11h13V9H14" /></svg>
              <svg viewBox="0 0 22 18"><path d="M11 3.5C9 1.8 5.5 1.5 1.5 2v13c4-.5 7.5-.2 9.5 1.5 2-1.7 5.5-2 9.5-1.5V2c-4-.5-7.5-.2-9.5 1.5zM11 3.5v13" /></svg>
              <svg viewBox="0 0 20 20"><rect x="5.5" y="1.5" width="13" height="13" rx="2.5" /><path d="M3 5.5v10a3 3 0 0 0 3 3h9.5" /></svg>
            </div>
            <span className="ip-home" />
          </div>
          <span className="ip-glare" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
