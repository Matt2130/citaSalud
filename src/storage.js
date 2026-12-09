import { iso, addD } from './utils.js';

const KEY = 'citasalud-react-v1';

export const seed = () => ({
  user: { nombre: 'María López', correo: 'maria.lopez@correo.mx' },
  fav: [1],
  fam: [{ id: 1, nombre: 'Roberto López', edad: 10, par: 'Hijo' }],
  citas: [
    { id: 1, med: 1, pac: 'María López', fecha: iso(addD(2)), hora: '10:30', mo: 'Control de presión', est: 'Confirmada' },
    { id: 2, med: 2, pac: 'Roberto López', fecha: iso(addD(1)), hora: '10:00', mo: '', est: 'Confirmada' },
  ],
  log: [{ t: 'Inicio de sesión de demostración', d: new Date().toISOString() }],
  nid: 3,
});

export function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (v && v.v === 1) return v.s;
  } catch (e) { /* sin datos guardados */ }
  return seed();
}
export function save(s) { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, s })); } catch (e) { /* ignorar */ } }
export function clear() { try { localStorage.removeItem(KEY); } catch (e) { /* ignorar */ } }
