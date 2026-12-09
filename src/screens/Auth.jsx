import { useApp } from '../context.js';
import { Icon, Logo } from '../components/Icon.jsx';
import { Field, Errs } from '../components/Field.jsx';
import { CORREO, validar } from '../utils.js';

function AuthShell({ canBack, children }) {
  const { nav, back } = useApp();
  return (
    <div className="auth">
      <aside className="side">
        <button className="homebtn" onClick={() => nav('welcome')} aria-label="Ir al inicio"><Logo live /></button>
        <h2>Tu cita médica, sin filas ni empalmes.</h2>
        <p>Elige especialista, día y horario desde tu celular o computadora.</p>
      </aside>
      <section className="authmain" style={{ position: 'relative' }}>
        {canBack && (
          <div style={{ position: 'absolute', top: 'calc(12px + env(safe-area-inset-top, 0px))', left: 14 }}>
            <button className="ib" onClick={back} aria-label="Volver"><Icon n="back" /></button>
          </div>
        )}
        <div className="in" style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>{children}</div>
      </section>
    </div>
  );
}

export function Welcome() {
  const { nav } = useApp();
  return (
    <AuthShell>
      <div className="authbody mlogo">
        <button className="homebtn" onClick={() => nav('welcome')} aria-label="CitaSalud, ir al inicio">
          <Logo live /><div className="mark">Cita<span>Salud</span></div>
        </button>
      </div>
      <div className="authbody" style={{ paddingTop: 0 }}>
        <h1>Bienvenido</h1>
        <p className="sub">Agenda una cita con tu médico en menos de un minuto.</p>
        <div className="dots" aria-hidden="true"><i /><i /><i /></div>
      </div>
      <div className="panel">
        <button className="btn" onClick={() => nav('registro')}>Crear una cuenta</button>
        <button className="btn ghost" onClick={() => nav('login')}>Ingresar</button>
      </div>
    </AuthShell>
  );
}

export function Login() {
  const { ui, setU, nav, act } = useApp();
  const submit = (e) => {
    e.preventDefault();
    const c = (ui.f.lc || '').trim(), p = ui.f.lp || '', er = [];
    if (!c) er.push('El campo «Correo electrónico» es obligatorio.');
    else if (!CORREO.test(c)) er.push('El correo no tiene un formato válido.');
    if (!p) er.push('El campo «Contraseña» es obligatorio.');
    if (er.length) return setU({ errs: er });
    act.login(c);
  };
  return (
    <AuthShell canBack>
      <div className="authbody">
        <h1>Inicia sesión</h1>
        <p className="sub">Ingresa para gestionar tus citas en el centro de especialidades.</p>
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <Errs list={ui.errs} />
        <Field id="lc" label="Correo electrónico" type="email" autoComplete="email" />
        <Field id="lp" label="Contraseña" type="password" autoComplete="current-password" />
        <button className="btn" type="submit">Ingresar</button>
      </form>
      <div className="panel">
        <p>¿Aún no te has registrado? <button className="link" onClick={() => nav('registro')}>Crear cuenta</button></p>
      </div>
    </AuthShell>
  );
}

export function Registro() {
  const { ui, setU, nav, act } = useApp();
  const submit = (e) => {
    e.preventDefault();
    const g = (k) => (ui.f[k] || '').trim();
    const d = { nombre: g('rn'), correo: g('rc'), edad: g('re'), password: ui.f.rp || '', confirmar: ui.f.rf || '' };
    const er = validar(d);
    if (er.length) return setU({ errs: er });
    act.register(d);
  };
  return (
    <AuthShell canBack>
      <div className="authbody" style={{ paddingTop: 34 }}>
        <h1>Crea tu cuenta</h1>
        <p className="sub">Regístrate para agendar tus citas en línea.</p>
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <Errs list={ui.errs} />
        <Field id="rn" label="Nombre completo" autoComplete="name" />
        <Field id="rc" label="Correo electrónico" type="email" autoComplete="email" />
        <Field id="re" label="Edad" type="number" inputMode="numeric" />
        <Field id="rp" label="Contraseña" type="password" autoComplete="new-password" />
        <p className="hint" style={{ margin: '-8px 0 14px' }}>Mínimo 8 caracteres. Se guarda cifrada.</p>
        <Field id="rf" label="Confirmar contraseña" type="password" autoComplete="new-password" />
        <button className="btn" type="submit">Registrarme</button>
      </form>
      <div className="panel">
        <p>¿Ya tienes cuenta? <button className="link" onClick={() => nav('login')}>Inicia sesión</button></p>
      </div>
    </AuthShell>
  );
}
