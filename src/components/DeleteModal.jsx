import { Modal, Button } from 'react-bootstrap';
export default function DeleteModal({show, onHide, onConfirm, name}){
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton><Modal.Title>Eliminar</Modal.Title></Modal.Header>
      <Modal.Body>¿Eliminar <strong>{name}</strong>? Esta acción no se puede deshacer.</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancelar</Button>
        <Button variant="danger" onClick={onConfirm}>Eliminar</Button>
      </Modal.Footer>
    </Modal>
  );
}
