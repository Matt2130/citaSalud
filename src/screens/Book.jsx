import { useApp } from '../context.js';
import { MED, ESP } from '../data.js';
import { Icon } from '../components/Icon.jsx';
import Avatar from '../components/Avatar.jsx';
import QR from '../components/QR.jsx';
import TopBar from '../components/TopBar.jsx';
import { Field } from '../components/Field.jsx';
import { addD, fmtD, folio, iso, medX, ocupado, qrText, turnos } from '../utils.js';

const DIAS = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

export default function Book() {
  const { data, ui, setU, nav, say, act } = useApp();
  const { fam, user, citas } = data;

  /* ---- comprobante ---- */
  if (ui.done) {
    const d = ui.done, m = medX(d.med);
    return (
      <>
        <TopBar title="Cita confirmada" />
        <div className="pg" style={{ maxWidth: 560 }}>
          <section className="card" style={{ marginTop: 12, textAlign: 'center' }}>
            <div className="check"><Icon n="ok" /></div>
            <h2>Te esperamos 10 minutos antes</h2>
            <dl style={{ textAlign: 'left' }}>
              <dt>Paciente</dt><dd>{d.pac}</dd>
              <dt>Médico</dt><dd>{m.n}</dd>
              <dt>Fecha</dt><dd style={{ textTransform: 'capitalize' }}>{fmtD(d.fecha, { weekday: 'long', day: 'numeric', month: 'long' })}</dd>
              <dt>Hora</dt><dd>{d.hora} h</dd>
              <dt>Lugar</dt><dd>Piso {m.p}, consultorio {m.c}</dd>
              <dt>Costo</dt><dd>${m.t} · pago en administración</dd>
            </dl>
            <div className="qrbox"><QR text={qrText(d)} /></div>
            <p className="folio">{folio(d)}</p>
            <p className="note" style={{ textAlign: 'center' }}>Muestra este código en recepción.</p>
            <div style={{ display: 'grid', gap: 10, marginTop: 22 }}>
              <button className="btn" onClick={() => nav('citas')}>Ver mis citas</button>
              <button className="btn ghost" onClick={() => setU({ done: null, hora: null, fecha: null })}>Agendar otra cita</button>
            </div>
          </section>
        </div>
      </>
    );
  }

  const m = medX(ui.med);
  const t0 = addD(0), lim = addD(60);
  const base = new Date(t0.getFullYear(), t0.getMonth() + ui.mes, 1);
  const nd = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  const ts = m ? turnos(m.i, m.f) : [];
  const listo = m && ui.fecha && ui.hora;

  const confirmar = () => {
    if (ocupado(m, ui.fecha, ui.hora, citas)) { say('El horario ya no está disponible.'); setU({ hora: null }); return; }
    act.book(m);
  };

  return (
    <>
      <TopBar title="Agendar cita" />
      <div className="pg">
        <p className="hint" style={{ textAlign: 'center', margin: '4px 0 14px' }}>Verifica la disponibilidad de la fecha y hora antes de agendar.</p>
        <div className="cols two">
          <section className="card">
            <div className="field">
              <label htmlFor="sm">Médico</label>
              <select id="sm" value={ui.med || ''} onChange={(e) => setU({ med: e.target.value ? +e.target.value : null, hora: null })}>
                <option value="">Selecciona médico</option>
                {ESP.slice(1).map((e) => (
                  <optgroup key={e} label={e}>
                    {MED.filter((x) => x.e === e).map((x) => <option key={x.id} value={x.id}>{x.n} · ${x.t}</option>)}
                  </optgroup>
                ))}
              </select>
            </div>
            {m && (
              <div className="row" style={{ paddingTop: 0 }}>
                <Avatar m={m} size={52} />
                <div className="info"><b>{m.n}</b><span>{m.e} · Piso {m.p}, consultorio {m.c}</span></div>
              </div>
            )}
            <Field id="mo" label="Motivo de consulta (opcional)" placeholder="Ej. Control de presión" />
            <div className="field">
              <label htmlFor="para">¿Para quién es la cita?</label>
              <select id="para" value={ui.para} onChange={(e) => setU({ para: e.target.value })}>
                <option value="yo">{user.nombre} (yo)</option>
                {fam.map((f) => <option key={f.id} value={f.id}>{f.nombre} ({f.par})</option>)}
              </select>
            </div>
          </section>

          <section className="card">
            <div className="cal">
              <div className="calh">
                <button disabled={ui.mes <= 0} onClick={() => setU({ mes: ui.mes - 1, fecha: null, hora: null })} aria-label="Mes anterior"><Icon n="back" /></button>
                <span>{base.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}</span>
                <button disabled={ui.mes >= 2} onClick={() => setU({ mes: ui.mes + 1, fecha: null, hora: null })} aria-label="Mes siguiente"><Icon n="next" /></button>
              </div>
              <div className="cg">
                {DIAS.map((d) => <span className="w" key={d}>{d}</span>)}
                {Array.from({ length: base.getDay() }, (_, i) => <i key={'b' + i} />)}
                {Array.from({ length: nd }, (_, i) => {
                  const dt = new Date(base.getFullYear(), base.getMonth(), i + 1);
                  const off = dt <= t0 || dt > lim || dt.getDay() === 0;
                  return (
                    <button key={i} disabled={off} aria-pressed={iso(dt) === ui.fecha}
                      aria-label={dt.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}
                      onClick={() => setU({ fecha: iso(dt), hora: null })}>{i + 1}</button>
                  );
                })}
              </div>
            </div>
            <h2 style={{ margin: '18px 0 10px' }}>Horarios</h2>
            {m && ui.fecha ? (
              <>
                <div className="slots">
                  {ts.map((h) => {
                    const oc = ocupado(m, ui.fecha, h, citas);
                    return <button key={h} className="slot" disabled={oc} aria-label={oc ? h + ' ocupado' : undefined} aria-pressed={ui.hora === h} onClick={() => setU({ hora: h })}>{h}</button>;
                  })}
                </div>
                <p className="note">Los horarios tachados ya están ocupados.</p>
              </>
            ) : <p className="note">Elige médico y fecha para ver los horarios libres.</p>}
            <button className="btn" style={{ marginTop: 18 }} disabled={!listo} onClick={confirmar}>
              Agendar cita{listo ? ` · ${ui.hora} h` : ''}
            </button>
          </section>
        </div>
      </div>
    </>
  );
}
