import { useState } from 'react';
import { useApp } from '../context.js';
import QR from '../components/QR.jsx';
import TopBar from '../components/TopBar.jsx';
import { fmtD, folio, futuras, medX, puedeCancelar, qrText } from '../utils.js';

export default function Appointments() {
  const { data, ui, setU, nav, say, act } = useApp();
  const [leaving, setLeaving] = useState(null);
  const lista = futuras(data.citas);

  const cancelar = (c) => {
    if (!puedeCancelar(c.fecha, c.hora)) { say('Solo se puede cancelar con 24 horas de anticipación.'); return; }
    setLeaving(c.id);
    setTimeout(() => { act.cancel(c.id); setLeaving(null); say('Cita cancelada. El horario quedó libre.'); }, 280);
  };

  return (
    <>
      <TopBar title="Mis citas" />
      <div className="pg" style={{ maxWidth: 760 }}>
        <p className="hint" style={{ textAlign: 'center', margin: '4px 0 14px' }}>Puedes cancelar con al menos 24 horas de anticipación.</p>
        <section className="card">
          {lista.length ? lista.map((c) => {
            const m = medX(c.med), ok = puedeCancelar(c.fecha, c.hora), open = ui.qr === c.id;
            return (
              <div className={'cita' + (leaving === c.id ? ' out' : '')} key={c.id}>
                <div className="when"><small>{fmtD(c.fecha, { month: 'short' }).replace('.', '')}</small>{new Date(c.fecha + 'T12:00').getDate()}</div>
                <div className="info">
                  <b>{m.n} · {c.hora} h</b>
                  <span>{m.e} · Piso {m.p}, consultorio {m.c}</span>
                  <span>Paciente: {c.pac}{c.mo ? ' · ' + c.mo : ''}</span>
                  {!ok && <p className="note">Faltan menos de 24 horas: ya no se puede cancelar en línea.</p>}
                </div>
                <div className="acts">
                  <button className="btn sm soft" aria-expanded={open} onClick={() => setU({ qr: open ? null : c.id })}>{open ? 'Ocultar QR' : 'Ver QR'}</button>
                  <button className="btn sm danger" disabled={!ok} onClick={() => cancelar(c)}>Cancelar</button>
                </div>
                {open && (
                  <>
                    <div className="qrbox" style={{ margin: '4px auto 6px' }}><QR text={qrText(c)} /></div>
                    <p className="folio" style={{ flexBasis: '100%', marginTop: 0 }}>{folio(c)}</p>
                  </>
                )}
              </div>
            );
          }) : (
            <div className="empty"><p>Aún no tienes citas.</p><button className="btn sm" style={{ marginTop: 12 }} onClick={() => nav('agendar')}>Agendar cita</button></div>
          )}
        </section>
      </div>
    </>
  );
}
