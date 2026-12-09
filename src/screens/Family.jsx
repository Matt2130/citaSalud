import { useApp } from '../context.js';
import TopBar from '../components/TopBar.jsx';
import { Field, Errs } from '../components/Field.jsx';
import { ini } from '../utils.js';

const PARENTESCOS = ['Hijo', 'Hija', 'Madre', 'Padre', 'Esposo', 'Esposa', 'Hermano', 'Hermana', 'Otro'];

export default function Family() {
  const { data, ui, setU, setF, nav, say, act } = useApp();

  const guardar = (e) => {
    e.preventDefault();
    const n = (ui.f.fn || '').trim(), ed = (ui.f.fe || '').trim(), p = ui.f.fp || '', er = [];
    if (!n) er.push('El campo «Nombre completo» es obligatorio.');
    if (ed === '' || !Number.isInteger(+ed) || +ed < 0 || +ed > 120) er.push('La edad debe ser un número entero entre 0 y 120.');
    if (!p) er.push('Selecciona el parentesco.');
    if (er.length) return setU({ errs: er });
    act.addFam({ nombre: n, edad: +ed, par: p });
    setU({ errs: [], f: { ...ui.f, fn: '', fe: '', fp: '' } });
    say('Familiar guardado.');
  };

  return (
    <>
      <TopBar title="Mis familiares" />
      <div className="pg">
        <p className="hint" style={{ textAlign: 'center', margin: '4px 0 14px' }}>Agrégalos para agendarles citas.</p>
        <div className="cols two">
          <section className="card">
            <h2>Agregar familiar</h2>
            <form onSubmit={guardar} noValidate>
              <Errs list={ui.errs} />
              <Field id="fn" label="Nombre completo" autoComplete="off" />
              <Field id="fe" label="Edad" type="number" inputMode="numeric" placeholder="Años cumplidos" />
              <div className="field">
                <label htmlFor="fp">Parentesco</label>
                <select id="fp" value={ui.f.fp || ''} onChange={(e) => setF('fp', e.target.value)}>
                  <option value="">Selecciona</option>
                  {PARENTESCOS.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
              <button className="btn" type="submit">Guardar familiar</button>
            </form>
          </section>
          <section className="card">
            <h2>Registrados</h2>
            {data.fam.length ? data.fam.map((f) => (
              <div className="row" key={f.id}>
                <span className="ini" style={{ width: 46, height: 46, fontSize: 15 }}>{ini(f.nombre)}</span>
                <div className="info"><b>{f.nombre}</b><span>{f.par} · {f.edad} años</span></div>
                <button className="btn sm soft" onClick={() => { setU({ para: String(f.id), med: null, fecha: null, hora: null }); nav('agendar'); }}>Agendar</button>
              </div>
            )) : <p className="empty">Todavía no hay familiares.</p>}
          </section>
        </div>
      </div>
    </>
  );
}
