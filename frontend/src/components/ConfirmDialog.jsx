import { Modal, Button } from 'react-bootstrap';

/**
 * ConfirmDialog Component
 * Reusable confirmation dialog
 * @param {Boolean} show - Whether to show the dialog
 * @param {String} title - Dialog title
 * @param {String} message - Dialog message
 * @param {Function} onConfirm - Callback when confirmed
 * @param {Function} onCancel - Callback when cancelled
 * @param {String} confirmText - Text for confirm button
 * @param {String} cancelText - Text for cancel button
 * @param {String} variant - Variant for confirm button (danger, primary, etc.)
 */
function ConfirmDialog({
  show,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger'
}) {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-0">{message}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          {cancelText}
        </Button>
        <Button variant={variant} onClick={onConfirm}>
          {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ConfirmDialog;
