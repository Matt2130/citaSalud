import { useApp } from '../context.js';

/** Campo de texto controlado; el valor vive en `ui.f` para no perderse al navegar. */
export function Field({ id, label, type = 'text', ...rest }) {
  const { ui, setF } = useApp();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={ui.f[id] || ''} onChange={(e) => setF(id, e.target.value)} {...rest} />
    </div>
  );
}

export function Errs({ list }) {
  if (!list.length) return null;
  return (
    <div className="err" role="alert">
      <ul>{list.map((e, i) => <li key={i}>{e}</li>)}</ul>
    </div>
  );
}
