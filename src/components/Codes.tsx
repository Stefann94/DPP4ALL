// Linear barcodes (EAN-13, GS1-128 / EAN-14) via bwip-js. QR helpers live in Qr.tsx and are re-exported here for the app.
import QRCode from 'qrcode';
import { toSVG } from 'bwip-js/browser';

export { qrSvg, qrPng, QrCode } from './Qr';
/** Smallest print size in mm for a URL, so each module stays ≥ 0.33 mm (camera-safe). */
export function minPrintMm(text: string): number {
  const modules = QRCode.create(text, { errorCorrectionLevel: 'H' }).modules.size + 8;
  return Math.max(15, Math.ceil(modules * 0.33));
}

/** Linear barcode via bwip-js. bcid: 'ean13' | 'gs1-128' | 'ean14' | 'gs1datamatrix' | 'code128'. text uses GS1 (AI) syntax for GS1 codes. */
export function barcodeSvg(bcid: string, text: string, opts: { height?: number; scale?: number; includetext?: boolean } = {}): string | null {
  try {
    return toSVG({ bcid, text, height: opts.height ?? 12, scale: opts.scale ?? 2, includetext: opts.includetext ?? true, textxalign: 'center' });
  } catch { return null; }
}
export function Barcode({ bcid, text, height, width }: { bcid: string; text: string; height?: number; width?: number }) {
  const svg = barcodeSvg(bcid, text, { height: height ?? 12 });
  if (!svg) return <span className="small" style={{ color: 'var(--bad)' }}>Cod invalid</span>;
  return <div style={{ background: '#fff', padding: 6, borderRadius: 6, lineHeight: 0, width }} dangerouslySetInnerHTML={{ __html: svg.replace('<svg ', '<svg style="width:100%;height:auto" ') }} />;
}
