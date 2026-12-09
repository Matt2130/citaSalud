import { useEffect } from 'react';

export default function Toast({ toast, clear }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clear, 3200);
    return () => clearTimeout(t);
  }, [toast, clear]);
  if (!toast) return null;
  return <div key={toast.n} className="toast" role="status">{toast.msg}</div>;
}
