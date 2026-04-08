import React, { useCallback, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Col, Table } from 'react-bootstrap';
import editIcon from '../assets/edit.png';
import deleteIcon from '../assets/delete.png';
import './ExpenseDetails.css';
import ExpenseModal from './ExpenseModal';
import DeleteConfirmation from './DeleteConfirmation';
import { formatExpenseDisplayDate, toDateInputValue } from '../utils/dates';
import { formatCurrency } from '../utils/formatCurrency';

function ExpenseDetails() {
  const {
    expenseDetails,
    fieldsData,
    updateFieldData,
    categories,
    saveExpense,
    resetFieldsData,
    updateFullFieldsData,
    deleteExpenseById,
    setExpenseToDeleteId,
  } = useAppContext();

  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const closeEditModal = useCallback(() => {
    setShowEditModal(false);
    setFieldErrors({});
    resetFieldsData();
  }, [resetFieldsData]);

  const handleEditExpense = useCallback(
    (row) => {
      updateFullFieldsData({
        _id: row._id,
        date: toDateInputValue(row.date),
        description: row.description,
        amount: row.amount,
        category: row.categoryName,
      });
      setFieldErrors({});
      setShowEditModal(true);
    },
    [updateFullFieldsData],
  );

  const handleSubmitEdit = useCallback(async () => {
    const result = await saveExpense();
    if (!result.ok) {
      setFieldErrors(result.errors ?? {});
      return;
    }
    setFieldErrors({});
    closeEditModal();
  }, [closeEditModal, saveExpense]);

  const clearErrorsOnEdit = useCallback(() => {
    setFieldErrors({});
  }, []);

  const handleDeleteClick = useCallback((row) => {
    setExpenseToDeleteId(row._id);
    setShowDeleteModal(true);
  }, [setExpenseToDeleteId]);

  const closeDeleteModal = useCallback(() => {
    setShowDeleteModal(false);
  }, []);

  const confirmDelete = useCallback(async () => {
    const ok = await deleteExpenseById();
    if (ok) closeDeleteModal();
  }, [closeDeleteModal, deleteExpenseById]);

  return (
    <>
      <Col xs={12} md={8}>
        <h3 className="h5 mb-3">Expense details</h3>
        <div className="table-responsive shadow-sm rounded overflow-hidden">
          <Table className="details-table mb-0" hover>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Description</th>
                <th scope="col" className="text-end">
                  Amount
                </th>
                <th scope="col" className="text-end actions-col">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {expenseDetails.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-muted text-center py-4">
                    No line items for this month.
                  </td>
                </tr>
              ) : (
                expenseDetails.map((row) => (
                  <tr key={row._id}>
                    <td className="text-nowrap">{formatExpenseDisplayDate(row.date)}</td>
                    <td>{row.description}</td>
                    <td className="text-end tabular-nums">{formatCurrency(row.amount)}</td>
                    <td className="text-end actions-col">
                      <div className="btn-group" role="group" aria-label="Row actions">
                        <button
                          type="button"
                          className="btn btn-sm expButton icon-btn"
                          onClick={() => handleEditExpense(row)}
                          aria-label={`Edit ${row.description}`}
                        >
                          <img src={editIcon} width={17} height={17} alt="" />
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm expDelete icon-btn"
                          onClick={() => handleDeleteClick(row)}
                          aria-label={`Delete ${row.description}`}
                        >
                          <img src={deleteIcon} width={17} height={17} alt="" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </Col>

      <ExpenseModal
        show={showEditModal}
        onHide={closeEditModal}
        modalTitle="Edit expense"
        submitLabel="Save changes"
        fieldsData={fieldsData}
        updateFieldData={updateFieldData}
        categories={categories}
        onSubmit={handleSubmitEdit}
        fieldErrors={fieldErrors}
        onFormInteraction={clearErrorsOnEdit}
      />

      <DeleteConfirmation
        show={showDeleteModal}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />
    </>
  );
}

export default ExpenseDetails;
