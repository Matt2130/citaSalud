import { useMemo } from 'react';
import qrcode from 'qrcode-generator';

/** Código QR estático en SVG (siempre sobre fondo blanco para que sea legible en tema oscuro). */
export default function QR({ text }) {
  const { size, d } = useMemo(() => {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
    const q = qrcode(0, 'M');
    q.addData(text);
    q.make();
    const n = q.getModuleCount(), margin = 3;
    let path = '';
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) if (q.isDark(r, c)) path += `M${c + margin} ${r + margin}h1v1h-1z`;
    return { size: n + margin * 2, d: path };
  }, [text]);
  return (
    <svg className="qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Código QR de la cita" shapeRendering="crispEdges">
      <rect width="100%" height="100%" fill="#fff" />
      <path d={d} fill="#132a4b" />
    </svg>
  );
}
