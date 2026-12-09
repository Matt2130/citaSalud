const SKIN = ['#f0c9a8', '#d9a37e', '#f6d5bb', '#b8805c', '#e8bd97'];
const BG = ['#dce8f7', '#cfe3f3', '#e3ecf9', '#d6e6ef'];
const HAIR = ['#2b2f3a', '#4a3426', '#8a8f99', '#1c1c24', '#6b4a2f'];

/** Avatar ilustrado de médico (sin imágenes externas). */
export default function Avatar({ m, size = 56 }) {
  const f = m.n.startsWith('Dra.');
  const skin = SKIN[m.k % 5];
  const hair = HAIR[(m.k * 3 + 1) % 5];
  return (
    <svg className="av" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" fill={BG[m.k % 4]} />
      {f && <path d="M14 40c-2-14 0-28 10-28s12 14 10 28z" fill={hair} />}
      <path d="M6 48c1-10 8-15 18-15s17 5 18 15z" fill="#fff" />
      <path d="M18 34v4a6 6 0 0012 0v-4" stroke="#1d3b66" strokeWidth="1.6" fill="none" />
      <circle cx="24" cy="19" r="8" fill={skin} />
      <path d="M16 18c0-6 4-9 9-9s7 3 7 8c-3-3-9-4-16 1z" fill={hair} />
    </svg>
  );
}
