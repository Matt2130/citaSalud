import { MED, DUR, HMIN } from './data.js';

export const iso = (d) =>
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
export const addD = (n) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };

export function turnos(a, b) {
  const [h1, m1] = a.split(':').map(Number), [h2, m2] = b.split(':').map(Number), r = [];
  for (let t = h1 * 60 + m1; t + DUR <= h2 * 60 + m2; t += DUR)
    r.push(String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'));
  return r;
}
export const puedeCancelar = (f, h) => (new Date(f + 'T' + h) - new Date()) / 36e5 >= HMIN;
export const hash = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const fmtD = (s, o) => new Date(s + 'T12:00').toLocaleDateString('es-MX', o);
export const ini = (n) => n.replace(/^(Dra?\.)\s/, '').split(' ').slice(0, 2).map((w) => w[0]).join('');
export const medX = (id) => MED.find((x) => x.id === id);
export const folio = (c) => 'CS-' + String(c.id).padStart(4, '0');
export const qrText = (c) => {
  const m = medX(c.med);
  return `CITASALUD\nFolio: ${folio(c)}\nPaciente: ${c.pac}\nMédico: ${m.n} (${m.e})\nFecha: ${c.fecha} ${c.hora}\nLugar: Piso ${m.p}, consultorio ${m.c}`;
};
export const futuras = (citas) =>
  citas
    .filter((c) => c.est === 'Confirmada' && new Date(c.fecha + 'T' + c.hora) > new Date())
    .sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
/** Un horario está ocupado si ya hay una cita confirmada o si es uno de los turnos simulados. */
export const ocupado = (m, f, h, citas) =>
  citas.some((c) => c.med === m.id && c.fecha === f && c.hora === h && c.est === 'Confirmada') ||
  hash(m.id + f + h) % 4 === 0;

export const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function validar(d) {
  const E = { nombre: 'Nombre completo', correo: 'Correo electrónico', edad: 'Edad', password: 'Contraseña', confirmar: 'Confirmar contraseña' };
  const er = [];
  for (const k in E) if (String(d[k] ?? '').trim() === '') er.push(`El campo «${E[k]}» es obligatorio.`);
  if (er.length) return er;
  if (!CORREO.test(d.correo)) er.push('El correo no tiene un formato válido.');
  const e = Number(d.edad);
  if (!Number.isInteger(e) || e < 0 || e > 120) er.push('La edad debe ser un número entero entre 0 y 120.');
  if (d.password.length < 8) er.push('La contraseña debe tener al menos 8 caracteres.');
  if (d.password !== d.confirmar) er.push('Las contraseñas no coinciden.');
  return er;
}
