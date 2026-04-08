import React from 'react';
import { Col, Table } from 'react-bootstrap';
import { useAppContext } from '../context/AppContext';
import './ExpenseSummary.css';

function ExpenseSummary() {
  const { expenseSummary } = useAppContext();

  return (
    <Col xs={12} md={4}>
      <h3 className="h5 mb-3">Expense summary</h3>
      <div className="table-responsive shadow-sm rounded overflow-hidden">
        <Table className="summary-table mb-0" hover>
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col" className="text-end">
                Share
              </th>
            </tr>
          </thead>
          <tbody>
            {expenseSummary.length === 0 ? (
              <tr>
                <td colSpan={2} className="text-muted text-center py-4">
                  No expenses for this month. Add one or pick another month.
                </td>
              </tr>
            ) : (
              expenseSummary.map((row) => (
                <tr key={row.categoryName}>
                  <td>{row.categoryName}</td>
                  <td className="text-end tabular-nums">{row.percentage}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
    </Col>
  );
}

export default ExpenseSummary;
