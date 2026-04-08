import React from 'react';
import { Container, Row } from 'react-bootstrap';
import ExpenseDetails from './ExpenseDetails';
import ExpenseSummary from './ExpenseSummary';
import './Expenses.css';

function Expenses() {
  return (
    <section className="expenses-section" aria-label="Expense tables">
      <Container>
        <Row className="g-4">
          <ExpenseSummary />
          <ExpenseDetails />
        </Row>
      </Container>
    </section>
  );
}

export default Expenses;
