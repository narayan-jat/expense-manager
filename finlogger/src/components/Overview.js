import React, { useCallback, useState } from 'react';
import { Container, Col, Row, Form, Button } from 'react-bootstrap';
import { useAppContext } from '../context/AppContext';
import './Overview.css';
import OverviewCard from './OverviewCard';
import balanceIcon from '../assets/balance.png';
import spendingIcon from '../assets/spending.png';
import incomeIcon from '../assets/income.png';
import ExpenseModal from './ExpenseModal';

function Overview() {
  const {
    income,
    totalExpense,
    fieldsData,
    updateFieldData,
    categories,
    saveExpense,
    resetFieldsData,
    selectedMonth,
    handleUpdateMonth,
    beginAddExpense,
  } = useAppContext();

  const [showModal, setShowModal] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const closeModal = useCallback(() => {
    setShowModal(false);
    setFieldErrors({});
    resetFieldsData();
  }, [resetFieldsData]);

  const openAddModal = useCallback(() => {
    beginAddExpense();
    setFieldErrors({});
    setShowModal(true);
  }, [beginAddExpense]);

  const handleSubmit = useCallback(async () => {
    const result = await saveExpense();
    if (!result.ok) {
      setFieldErrors(result.errors ?? {});
      return;
    }
    setFieldErrors({});
    closeModal();
  }, [closeModal, saveExpense]);

  const clearErrorsOnEdit = useCallback(() => {
    setFieldErrors({});
  }, []);

  const balance = income - totalExpense;

  return (
    <section className="overview py-4" aria-labelledby="overview-heading">
      <Container>
        <Row className="align-items-center g-3">
          <Col xs={12} md={6}>
            <h2 id="overview-heading" className="overview-heading mb-0">
              Overview
            </h2>
          </Col>
          <Col xs={12} md={6}>
            <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-md-end gap-3 overview-actions">
              <Form.Group controlId="overview-month" className="mb-0 flex-grow-1 flex-sm-grow-0">
                <Form.Label className="visually-hidden">Statement month</Form.Label>
                <Form.Control
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => handleUpdateMonth(e.target.value)}
                  aria-label="Select month for expenses"
                />
              </Form.Group>
              <Button
                variant="primary"
                type="button"
                className="finlogger-btn-primary text-nowrap"
                onClick={openAddModal}
              >
                Add expense
              </Button>
            </div>
          </Col>
        </Row>
        <Row className="g-3 mt-1">
          <Col sm={12} md={4}>
            <OverviewCard iconSrc={spendingIcon} label="Expenses" value={totalExpense} />
          </Col>
          <Col sm={12} md={4}>
            <OverviewCard iconSrc={incomeIcon} label="Monthly income" value={income} />
          </Col>
          <Col sm={12} md={4}>
            <OverviewCard iconSrc={balanceIcon} label="Balance" value={balance} />
          </Col>
        </Row>
      </Container>

      <ExpenseModal
        show={showModal}
        onHide={closeModal}
        modalTitle="Add expense"
        submitLabel="Save expense"
        fieldsData={fieldsData}
        updateFieldData={updateFieldData}
        categories={categories}
        onSubmit={handleSubmit}
        fieldErrors={fieldErrors}
        onFormInteraction={clearErrorsOnEdit}
      />
    </section>
  );
}

export default Overview;
