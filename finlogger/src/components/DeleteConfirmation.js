import React from 'react';
import { Modal, Button } from 'react-bootstrap';

function DeleteConfirmation({ show, onClose, onConfirm }) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Delete expense?</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        This removes the expense for the current dataset. This action cannot be undone.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" type="button" onClick={onConfirm}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default DeleteConfirmation;
