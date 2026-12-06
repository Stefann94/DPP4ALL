// QR codes (GS1 Digital Link) rendered as SVG. The `qrcode` library is loaded on demand, so pages that show a QR
// (the public site) don't pay for it up front, and never pull in the barcode library (bwip-js, see Codes.tsx).
import { useEffect, useState } from 'react';

const lib = () => import('qrcode').then(m => m.default);

/** SVG markup for a QR code. Error correction H, quiet zone 4 modules. */
export async function qrSvg(text: string, opts: { sizeMm?: number; dark?: string; light?: string } = {}): Promise<string> {
  const QRCode = await lib();
  const svg = await QRCode.toString(text, { type: 'svg', errorCorrectionLevel: 'H', margin: 4, color: { dark: opts.dark ?? '#000000', light: opts.light ?? '#ffffff' } });
  return opts.sizeMm ? svg.replace('<svg ', `<svg width="${opts.sizeMm}mm" height="${opts.sizeMm}mm" `) : svg;
}
export async function qrPng(text: string, px = 1024): Promise<Blob> {
  const QRCode = await lib();
  const url = await QRCode.toDataURL(text, { errorCorrectionLevel: 'H', margin: 4, width: px });
  return (await fetch(url)).blob();
}

export function QrCode({ value, size = 140, title }: { value: string | null; size?: number; title?: string }) {
  const [svg, setSvg] = useState('');
  useEffect(() => { let live = true; if (value) qrSvg(value).then(s => live && setSvg(s)); else setSvg(''); return () => { live = false; }; }, [value]);
  if (!value) return <div style={{ width: size, height: size, display: 'grid', placeItems: 'center', background: 'var(--surface-2)', border: '1px dashed var(--line-strong)', borderRadius: 8, color: 'var(--ink-3)', fontSize: 12, textAlign: 'center', padding: 8 }}>QR după un GTIN valid</div>;
  return <div title={title} style={{ width: size, height: size, background: '#fff', borderRadius: 8, padding: 0, lineHeight: 0 }} dangerouslySetInnerHTML={{ __html: svg.replace('<svg ', `<svg width="${size}" height="${size}" `) }} />;
}
