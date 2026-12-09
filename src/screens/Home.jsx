import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useApp } from '../context.js';
import { MED, ESP } from '../data.js';
import { Icon } from '../components/Icon.jsx';
import Avatar from '../components/Avatar.jsx';
import SpecialtyModal from '../components/SpecialtyModal.jsx';
import { fmtD, ini, medX, futuras } from '../utils.js';

const OPTIONS = ['Todas', 'Favoritos', ...ESP.slice(1)];

export default function Home() {
  const { data, ui, setU, nav, say, theme, toggleTheme, act } = useApp();
  const { fav, user, citas } = data;
  const h = new Date().getHours();
  const saludo = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  const fc = futuras(citas);
  const q = ui.q.toLowerCase();

  const cnt = (e) => (e === 'Todas' ? MED.length : e === 'Favoritos' ? fav.length : MED.filter((m) => m.e === e).length);
  const lista = MED
    .filter((m) => (ui.esp === 'Todas' || (ui.esp === 'Favoritos' ? fav.includes(m.id) : m.e === ui.esp)) && (m.n + ' ' + m.e).toLowerCase().includes(q))
    .sort((a, b) => (fav.includes(b.id) - fav.includes(a.id)) || a.id - b.id);
  const favs = lista.filter((m) => fav.includes(m.id));
  const otros = lista.filter((m) => !fav.includes(m.id));

  /* ---- flechas del carrusel de especialidades ---- */
  const chips = useRef(null);
  const [can, setCan] = useState({ l: false, r: true });
  const upd = () => {
    const c = chips.current;
    if (c) setCan({ l: c.scrollLeft > 2, r: c.scrollLeft + c.clientWidth < c.scrollWidth - 2 });
  };
  useEffect(() => { upd(); window.addEventListener('resize', upd); return () => window.removeEventListener('resize', upd); }, []);
  useEffect(() => {
    const c = chips.current, b = c && c.querySelector('.chip[aria-pressed="true"]');
    if (b && c.scrollTo) c.scrollTo({ left: b.offsetLeft - (c.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  }, [ui.esp]);
  const slide = (dir) => {
    const c = chips.current;
    if (c && c.scrollBy) c.scrollBy({ left: dir * Math.max(180, c.clientWidth * 0.7), behavior: 'smooth' });
  };

  /* ---- favoritos: la tarjeta sube con una animación (FLIP) ---- */
  const flip = useRef(null);
  const toggleFav = (m) => {
    const was = fav.includes(m.id);
    flip.current = { id: m.id, was, first: new Map([...document.querySelectorAll('.mc')].map((x) => [x.dataset.id, x.getBoundingClientRect()])) };
    act.toggleFav(m.id);
    say(was ? `${m.n} se quitó de favoritos.` : `${m.n} se agregó a favoritos y subió al inicio de la lista.`);
  };
  useLayoutEffect(() => {
    const f = flip.current;
    if (!f) return;
    flip.current = null;
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('.mc').forEach((x) => {
      const o = f.first.get(x.dataset.id);
      if (!o || calm || !x.animate) return;
      const n = x.getBoundingClientRect(), dx = o.left - n.left, dy = o.top - n.top;
      if (dx || dy) x.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
    const el = document.querySelector(`.mc[data-id="${f.id}"]`);
    if (el) {
      const st = el.querySelector('.star');
      if (st) st.classList.add('pulse');
      const rc = el.getBoundingClientRect();
      if (!f.was && el.scrollIntoView && (rc.top < 90 || rc.bottom > innerHeight - 90)) el.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  }, [fav]);

  const pick = (e) => setU({ esp: e, modal: false });
  const goBook = (m) => { setU({ med: m.id, hora: null, fecha: null, mes: 0 }); nav('agendar'); };
  const card = (m) => {
    const f = fav.includes(m.id);
    return (
      <div key={m.id} className={'mc' + (f ? ' fav' : '')} data-id={m.id} role="button" tabIndex={0} aria-label={`Agendar con ${m.n}`}
        onClick={() => goBook(m)}
        onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); goBook(m); } }}>
        <button className="star" aria-pressed={f} aria-label={f ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          onClick={(e) => { e.stopPropagation(); toggleFav(m); }}><Icon n="star" /></button>
        <Avatar m={m} size={68} />
        <b>{m.n}</b><span>{m.e}</span><span>Piso {m.p} · Cons. {m.c}</span>
        <i className="p" style={{ fontStyle: 'normal' }}>${m.t}</i>
      </div>
    );
  };

  return (
    <>
      <div className="top">
        <div className="who">
          <span className="ini">{ini(user.nombre)}</span>
          <div><small>{saludo}</small><b>{user.nombre.split(' ')[0]}</b></div>
        </div>
        <button className="ib" onClick={toggleTheme} aria-label="Cambiar tema"><Icon n={theme === 'dark' ? 'sun' : 'moon'} className="spin" key={theme} /></button>
        <button className="ib" onClick={() => say(fc.length ? `Tienes ${fc.length} ${fc.length > 1 ? 'citas próximas' : 'cita próxima'}.` : 'No tienes notificaciones nuevas.')} aria-label="Notificaciones"><Icon n="bell" /></button>
      </div>
      <div className="pg">
        <h2 className="t">Citas programadas <button className="link" onClick={() => nav('citas')}>Ver todas</button></h2>
        {fc.length ? (
          <div className="rail">
            {fc.map((c) => {
              const m = medX(c.med);
              return (
                <article className="cc" key={c.id}>
                  <div className="r">
                    <Avatar m={m} size={48} />
                    <div><b>{m.n}</b><span>{m.e}</span></div>
                    <button className="x" onClick={() => nav('citas')} aria-label="Ver cita"><Icon n="dots" /></button>
                  </div>
                  <div className="mo">
                    {c.mo ? c.mo + ' · ' : ''}Piso {m.p}, consultorio {m.c}
                    {c.pac !== user.nombre && <><br />Paciente: {c.pac}</>}
                  </div>
                  <div className="f"><span>{fmtD(c.fecha, { day: 'numeric', month: 'long' })}</span><span>{c.hora} h</span></div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="card empty"><p>No tienes citas próximas.</p><button className="btn sm" style={{ marginTop: 12 }} onClick={() => nav('agendar')}>Agendar cita</button></div>
        )}

        <div className="sech">
          <h2 className="t">Médicos</h2>
          <button className="btn sm soft" onClick={() => setU({ modal: true })} aria-haspopup="dialog"><Icon n="grid" /> Especialidades</button>
        </div>
        <div className="search">
          <Icon n="search" />
          <input type="search" placeholder="Buscar médico o especialidad" value={ui.q} onChange={(e) => setU({ q: e.target.value })} aria-label="Buscar médico o especialidad" />
        </div>
        <div className="spbar">
          <button className="arr" disabled={!can.l} onClick={() => slide(-1)} aria-label="Especialidades anteriores"><Icon n="back" /></button>
          <div className="chips" ref={chips} onScroll={upd} role="group" aria-label="Especialidad">
            {OPTIONS.map((e) => (
              <button key={e} className="chip" aria-pressed={e === ui.esp} onClick={() => pick(e)}>
                {e === 'Favoritos' && <Icon n="star" />}{e}<em>{cnt(e)}</em>
              </button>
            ))}
          </div>
          <button className="arr" disabled={!can.r} onClick={() => slide(1)} aria-label="Más especialidades"><Icon n="next" /></button>
        </div>

        {!lista.length ? (
          <p className="empty">{ui.esp === 'Favoritos' && !fav.length ? 'Aún no tienes favoritos. Toca la ★ de un médico para guardarlo aquí.' : 'No encontramos médicos con esa búsqueda.'}</p>
        ) : favs.length && otros.length ? (
          <div className="grid">
            <p className="glabel"><Icon n="star" /> Tus favoritos</p>
            {favs.map(card)}
            <p className="glabel">Otros médicos</p>
            {otros.map(card)}
          </div>
        ) : (
          <div className="grid">{lista.map(card)}</div>
        )}
      </div>
      {ui.modal && <SpecialtyModal onClose={() => setU({ modal: false })} onPick={pick} cnt={cnt} options={OPTIONS} />}
    </>
  );
}
