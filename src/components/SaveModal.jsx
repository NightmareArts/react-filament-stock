import { Modal, Button } from 'react-bootstrap';

/**
 * Modal de confirmación para guardar cambios.
 * Uso:
 * <SaveModal
 *   show={show}
 *   onHide={()=>setShow(false)}
 *   onConfirm={handleConfirm}
 *   title="Guardar cambios"
 *   body="¿Deseas guardar los cambios realizados?"
 * />
 */
export default function SaveModal({ show, onHide, onConfirm, title, body }) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title || 'Confirmar acción'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{body || '¿Confirmas esta acción?'}</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancelar</Button>
        <Button variant="primary" onClick={onConfirm}>Confirmar</Button>
      </Modal.Footer>
    </Modal>
  );
}
