import { useEffect, useState } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

/**
 * Pequeño "bus" de toasts para dispararlos desde cualquier parte
 * import { toastSuccess, toastError, toastInfo, toastWarn } from './ToastStack'
 */
const listeners = new Set();

function emitToast(toast) {
  listeners.forEach((fn) => fn(toast));
}

export function toastSuccess(message, title = 'Éxito') {
  emitToast({ id: crypto.randomUUID(), bg: 'success', title, message });
}
export function toastError(message, title = 'Error') {
  emitToast({ id: crypto.randomUUID(), bg: 'danger', title, message });
}
export function toastInfo(message, title = 'Info') {
  emitToast({ id: crypto.randomUUID(), bg: 'info', title, message });
}
export function toastWarn(message, title = 'Atención') {
  emitToast({ id: crypto.randomUUID(), bg: 'warning', title, message });
}

/**
 * Coloca este componente una sola vez (por ejemplo, en App.jsx debajo del <NavbarApp/>)
 * <ToastStack />
 */
export default function ToastStack() {
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    const handler = (t) => setQueue((q) => [...q, t]);
    listeners.add(handler);
    return () => listeners.delete(handler);
  }, []);

  const onClose = (id) => setQueue((q) => q.filter((t) => t.id !== id));

  return (
    <ToastContainer className="p-3" position="top-end">
      {queue.map((t) => (
        <Toast
          key={t.id}
          bg={t.bg}
          onClose={() => onClose(t.id)}
          delay={3500}
          autohide
        >
          <Toast.Header closeButton>
            <strong className="me-auto">{t.title}</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{t.message}</Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  );
}
