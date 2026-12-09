import { useCallback, useEffect, useMemo, useState } from 'react';
import { Ctx } from './context.js';
import { useRouter } from './useRouter.js';
import { useTheme } from './useTheme.js';
import { clear, load, save } from './storage.js';
import { Icon } from './components/Icon.jsx';
import Nav from './components/Nav.jsx';
import Toast from './components/Toast.jsx';
import { Welcome, Login, Registro } from './screens/Auth.jsx';
import Home from './screens/Home.jsx';
import Book from './screens/Book.jsx';
import Appointments from './screens/Appointments.jsx';
import Family from './screens/Family.jsx';
import Account from './screens/Account.jsx';

const DEMO = { lc: 'maria.lopez@correo.mx', lp: 'demo1234' };
const withLog = (d, t, patch = {}) => ({ ...d, ...patch, log: [{ t, d: new Date().toISOString() }, ...d.log].slice(0, 20) });

const initialUi = () => ({
  auth: false, esp: 'Todas', q: '', med: null, fecha: null, hora: null, mes: 0, para: 'yo',
  done: null, errs: [], qr: null, modal: false, f: { ...DEMO },
});

export default function App() {
  const [data, setData] = useState(load);
  const [ui, setUi] = useState(initialUi);
  const [toast, setToast] = useState(null);
  const [theme, toggleTheme] = useTheme();

  const setU = useCallback((p) => setUi((u) => ({ ...u, ...p })), []);
  const setF = useCallback((k, v) => setUi((u) => ({ ...u, f: { ...u.f, [k]: v } })), []);
  const say = useCallback((msg) => setToast({ msg, n: Date.now() }), []);
  const clearToast = useCallback(() => setToast(null), []);

  // Al cambiar de pantalla: se limpian errores y la ventana de especialidades
  const onRoute = useCallback((v) => setUi((u) => ({ ...u, errs: [], modal: false, done: v === 'agendar' ? u.done : null })), []);
  const router = useRouter(ui.auth, onRoute);
  const { view, nav } = router;

  useEffect(() => { save(data); }, [data]);

  const act = {
    toggleFav: (id) => setData((d) => ({ ...d, fav: d.fav.includes(id) ? d.fav.filter((x) => x !== id) : [...d.fav, id] })),
    addFam: (f) => setData((d) => withLog(d, `Familiar agregado: ${f.nombre}`, { fam: [...d.fam, { id: d.nid, ...f }], nid: d.nid + 1 })),
    cancel: (id) => setData((d) => {
      const c = d.citas.find((x) => x.id === id);
      return withLog(d, `Cita cancelada: ${c.fecha} ${c.hora}`, { citas: d.citas.map((x) => (x.id === id ? { ...x, est: 'Cancelada' } : x)) });
    }),
    book: (m) => {
      const f = ui.para === 'yo' ? null : data.fam.find((x) => String(x.id) === String(ui.para));
      const c = { id: data.nid, med: m.id, pac: f ? f.nombre : data.user.nombre, fecha: ui.fecha, hora: ui.hora, mo: (ui.f.mo || '').trim(), est: 'Confirmada' };
      setData((d) => withLog(d, `Cita agendada: ${m.n}, ${c.fecha} ${c.hora}`, { citas: [...d.citas, c], nid: d.nid + 1 }));
      setUi((u) => ({ ...u, done: c, hora: null, fecha: null, para: 'yo', f: { ...u.f, mo: '' } }));
      window.scrollTo({ top: 0 });
    },
    login: (correo) => {
      router.setAuth(true);
      setData((d) => withLog(d, 'Inicio de sesión: ' + correo));
      setUi((u) => ({ ...u, auth: true, errs: [], f: {} }));
      nav('inicio', true);
    },
    register: (d0) => {
      router.setAuth(true);
      setData((d) => withLog(d, `Registro de paciente: ${d0.correo}`, { user: { nombre: d0.nombre, correo: d0.correo }, nid: d.nid + 1 }));
      setUi((u) => ({ ...u, auth: true, errs: [], f: {} }));
      nav('inicio', true);
      say('Registro completado. Tu número de paciente es ' + data.nid);
    },
    logout: () => {
      router.setAuth(false);
      setUi((u) => ({ ...u, auth: false, errs: [], f: { ...DEMO } }));
      nav('welcome', true);
    },
    reset: () => { clear(); location.reload(); },
  };

  const ctx = { data, ui, setU, setF, say, theme, toggleTheme, act, ...router };
  const dir = router.back ? 'go-f' : 'go-a';

  let screen;
  if (!ui.auth) screen = { welcome: Welcome, login: Login, registro: Registro }[view] || Welcome;
  else screen = { inicio: Home, agendar: Book, citas: Appointments, fam: Family, cuenta: Account }[view] || Home;
  const Screen = screen;

  return (
    <Ctx.Provider value={ctx}>
      <button className="fab" hidden={ui.auth} onClick={toggleTheme} aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}>
        <Icon n={theme === 'dark' ? 'sun' : 'moon'} className="spin" key={theme} />
      </button>
      {ui.auth ? (
        <div className="app">
          <Nav />
          <main key={router.n} className={dir}><Screen /></main>
        </div>
      ) : (
        <div key={router.n} className={dir}><Screen /></div>
      )}
      <Toast toast={toast} clear={clearToast} />
    </Ctx.Provider>
  );
}
