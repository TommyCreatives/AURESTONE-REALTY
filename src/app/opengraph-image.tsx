import { ImageResponse } from 'next/og';

export const alt = 'AURESTONE REALTY — Property. Elevated.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0B0B0B' }}>
        <div style={{ display: 'flex', fontSize: 84, letterSpacing: 18, color: '#DBB77E' }}>AURESTONE</div>
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 16, marginTop: 14, color: '#DBB77E' }}>REALTY</div>
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 8, marginTop: 56, color: '#EDE6DA' }}>PROPERTY. ELEVATED.</div>
      </div>
    ),
    size,
  );
}
