import { useCallback, useEffect, useRef, useState } from 'react';

const AUTHV = ['welcome', 'login', 'registro'];
const APPV = ['inicio', 'agendar', 'citas', 'fam', 'cuenta'];

/**
 * Navegación por hash (#vista) con historial.
 * El botón atrás (del navegador, del celular o de la app) regresa a la pantalla anterior
 * y se restaura la posición del scroll.
 */
export function useRouter(auth, onRoute) {
  const stack = useRef([]);
  const scroll = useRef({});
  const current = useRef('welcome');
  const authRef = useRef(auth);
  const cb = useRef(onRoute);
  authRef.current = auth;
  cb.current = onRoute;
  const [state, setState] = useState({ view: 'welcome', back: false, n: 0 });

  const route = useCallback(() => {
    scroll.current[current.current] = window.scrollY;
    let v = location.hash.slice(1);
    const ok = authRef.current ? APPV : AUTHV;
    if (!ok.includes(v)) {
      v = authRef.current ? 'inicio' : 'welcome';
      try { history.replaceState(null, '', '#' + v); } catch (e) { /* ignorar */ }
    }
    let back = false;
    const s = stack.current;
    if (s.length > 1 && s[s.length - 2] === v) { s.pop(); back = true; }
    else if (s[s.length - 1] !== v) s.push(v);
    current.current = v;
    cb.current && cb.current(v);
    setState((p) => ({ view: v, back, n: p.n + 1 }));
    requestAnimationFrame(() => window.scrollTo({ top: back ? scroll.current[v] || 0 : 0 }));
  }, []);

  useEffect(() => {
    route();
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, [route]);

  const nav = useCallback((v, replace) => {
    if (replace) {
      stack.current = [];
      try { history.replaceState(null, '', '#' + v); } catch (e) { location.hash = v; return; }
      route();
    } else if (location.hash.slice(1) === v) route();
    else location.hash = v;
  }, [route]);

  const back = useCallback(() => {
    if (stack.current.length > 1) history.back();
    else nav(authRef.current ? 'inicio' : 'welcome');
  }, [nav]);

  const setAuth = useCallback((a) => { authRef.current = a; }, []);
  return { ...state, nav, back, setAuth };
}
