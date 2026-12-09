import { useApp } from '../context.js';
import { Icon } from '../components/Icon.jsx';
import TopBar from '../components/TopBar.jsx';
import { ini } from '../utils.js';

export default function Account() {
  const { data, theme, toggleTheme, act } = useApp();
  return (
    <>
      <TopBar title="Mi cuenta" />
      <div className="pg">
        <div className="cols two">
          <div>
            <section className="card">
              <div className="row" style={{ paddingTop: 0 }}>
                <span className="ini" style={{ width: 64, height: 64, fontSize: 20 }}>{ini(data.user.nombre)}</span>
                <div className="info"><b style={{ fontSize: 18 }}>{data.user.nombre}</b><span>{data.user.correo}</span></div>
              </div>
              <div className="sw" style={{ padding: '16px 0' }}>
                <span>Tema oscuro</span>
                <button className="tg" role="switch" aria-checked={theme === 'dark'} aria-label="Tema oscuro" onClick={toggleTheme} />
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <button className="btn ghost" onClick={act.reset}>Reiniciar demo</button>
                <button className="btn soft" onClick={act.logout}><Icon n="out" /> Cerrar sesión</button>
              </div>
            </section>
          </div>
          <section className="card">
            <h2>Bitácora de accesos</h2>
            <p className="note" style={{ margin: '-6px 0 8px' }}>Solo se agregan registros; no se pueden editar ni borrar.</p>
            <ul className="log">
              {data.log.map((l, i) => (
                <li key={i}>{l.t}<br /><small>{new Date(l.d).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })}</small></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
