import { useApp } from '../context.js';
import { Icon, Logo } from './Icon.jsx';

const ITEMS = [
  ['inicio', 'home', 'Inicio'],
  ['agendar', 'cal', 'Agendar'],
  ['citas', 'list', 'Mis citas'],
  ['fam', 'fam', 'Familiares'],
  ['cuenta', 'user', 'Mi cuenta'],
];

export default function Nav() {
  const { view, nav } = useApp();
  return (
    <nav aria-label="Principal">
      <button className="brand" onClick={() => nav('inicio')} aria-label="CitaSalud, ir al inicio">
        <Logo />Cita<span style={{ fontWeight: 500, color: 'var(--azul)' }}>Salud</span>
      </button>
      {ITEMS.map(([k, i, l]) => (
        <button key={k} onClick={() => nav(k)} aria-current={view === k ? 'page' : undefined}>
          <Icon n={i} /><span>{l}</span>
        </button>
      ))}
    </nav>
  );
}
