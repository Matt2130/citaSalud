import { useEffect, useRef } from 'react';
import { useApp } from '../context.js';
import { MED, ESP } from '../data.js';
import { Icon } from './Icon.jsx';

/** Ventana con todas las especialidades. Se cierra con Esc, con la X o tocando el fondo. */
export default function SpecialtyModal({ onClose, onPick, cnt, options }) {
  const { ui } = useApp();
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    document.documentElement.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      if (prev && prev.focus) prev.focus();
    };
  }, [onClose]);

  return (
    <div className="mback" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="mt">
        <header>
          <div style={{ flex: 1 }}>
            <h2 id="mt">Especialidades</h2>
            <p className="hint">{MED.length} médicos · {ESP.length - 1} especialidades</p>
          </div>
          <button ref={closeRef} className="ib mx" onClick={onClose} aria-label="Cerrar"><Icon n="x" /></button>
        </header>
        <div className="tiles">
          {options.map((e) => {
            const c = cnt(e);
            return (
              <button key={e} className="tile" aria-pressed={e === ui.esp} onClick={() => onPick(e)}>
                {e === 'Favoritos' && <Icon n="star" />}
                {e}
                <span>{c} {c === 1 ? 'médico' : 'médicos'}</span>
                {e === ui.esp && <i className="ck"><Icon n="ok" /></i>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
