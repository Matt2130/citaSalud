import { useApp } from '../context.js';
import { Icon, Logo } from './Icon.jsx';

/** Barra superior de las pantallas internas: atrás, título y logo (lleva al inicio). */
export default function TopBar({ title }) {
  const { back, nav } = useApp();
  return (
    <div className="top">
      <button className="ib back" onClick={back} aria-label="Volver"><Icon n="back" /></button>
      <h1>{title}</h1>
      <button className="ib lb" onClick={() => nav('inicio')} aria-label="CitaSalud, ir al inicio"><Logo className="mini" /></button>
    </div>
  );
}
