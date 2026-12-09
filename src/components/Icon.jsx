// Iconos de trazo (24x24). Los trazos son constantes del proyecto, no datos del usuario.
const PATHS = {home:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M12 13v5M9.500 15.500h5"/>',list:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',fam:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5a3.500 3.500 0 010 7M18 14c2 .5 3.200 2.500 3.500 6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.500 4-6.500 8-6.500s7.200 2 8 6.500"/>',bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5"/>',moon:'<path d="M20 14.500A8.500 8.500 0 119.500 4a7 7 0 0010.500 10.500z"/>',star:'<path d="M12 3l2.700 5.600 6.100.8-4.500 4.300 1.100 6.100L12 16.800 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8z"/>',dots:'<circle cx="5" cy="12" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="19" cy="12" r="1.200"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7"/>',out:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};

export function Icon({ n, className = '' }) {
  return (
    <svg className={('i ' + className).trim()} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PATHS[n] }} />
  );
}

/** Logo: corazón con línea de pulso. `live` activa el latido animado. */
export function Logo({ className = '', live = false }) {
  return (
    <svg className={('logo ' + (live ? 'live ' : '') + className).trim()} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 56S6 40 6 22a13 13 0 0126-4 13 13 0 0126 4c0 18-26 34-26 34z" fill="#3d6fb0" />
      <path pathLength="1" d="M11 31h12l4-9 8 18 5-9h13" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
