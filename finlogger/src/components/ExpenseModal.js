import React from 'react';
import { Alert, Button, Form, Modal } from 'react-bootstrap';
import { BRAND } from '../constants/theme';

function ExpenseModal({
  show,
  onHide,
  modalTitle,
  submitLabel,
  fieldsData,
  updateFieldData,
  categories,
  onSubmit,
  fieldErrors = {},
  onFormInteraction,
}) {
  const { date, description, category, amount } = fieldsData;

  const handleInputChange = (event) => {
    onFormInteraction?.();
    updateFieldData(event.target.name, event.target.value);
  };

  const hasErrors = Object.keys(fieldErrors).length > 0;

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{modalTitle}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {hasErrors ? (
          <Alert variant="danger" className="mb-3" role="alert">
            Please fix the highlighted fields below.
          </Alert>
        ) : null}
        <Form
          id="expense-form"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <Form.Group className="mb-3" controlId="expense-field-date">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={date}
              onChange={handleInputChange}
              isInvalid={Boolean(fieldErrors.date)}
              aria-invalid={Boolean(fieldErrors.date)}
              aria-describedby={fieldErrors.date ? 'expense-date-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="expense-date-error">
              {fieldErrors.date}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="expense-field-category">
            <Form.Label>Category</Form.Label>
            <Form.Select
              name="category"
              value={category}
              onChange={handleInputChange}
              aria-label="Expense category"
              isInvalid={Boolean(fieldErrors.category)}
              aria-invalid={Boolean(fieldErrors.category)}
              aria-describedby={fieldErrors.category ? 'expense-category-error' : undefined}
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid" id="expense-category-error">
              {fieldErrors.category}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="expense-field-description">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              name="description"
              placeholder="What was this expense for?"
              value={description}
              onChange={handleInputChange}
              isInvalid={Boolean(fieldErrors.description)}
              aria-invalid={Boolean(fieldErrors.description)}
              aria-describedby={
                fieldErrors.description ? 'expense-description-error' : undefined
              }
            />
            <Form.Control.Feedback type="invalid" id="expense-description-error">
              {fieldErrors.description}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="expense-field-amount">
            <Form.Label>Amount (USD)</Form.Label>
            <Form.Control
              type="number"
              name="amount"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder="0.00"
              value={amount === '' || amount == null ? '' : String(amount)}
              onChange={handleInputChange}
              isInvalid={Boolean(fieldErrors.amount)}
              aria-invalid={Boolean(fieldErrors.amount)}
              aria-describedby={fieldErrors.amount ? 'expense-amount-error' : undefined}
            />
            <Form.Control.Feedback type="invalid" id="expense-amount-error">
              {fieldErrors.amount}
            </Form.Control.Feedback>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" type="button" onClick={onHide}>
          Cancel
        </Button>
        <Button
          variant="primary"
          type="submit"
          form="expense-form"
          style={{ backgroundColor: BRAND.primary, borderColor: BRAND.primary }}
        >
          {submitLabel}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ExpenseModal;
