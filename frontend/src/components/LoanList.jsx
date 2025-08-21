import { useState } from 'react';
import ConfirmationModal from './ConfirmationModal';

const LoanList = ({ loans, loading, onLoanVerdict }) => {
  // Approving or rejecting a loan shouldn't happen by mistake,
  // so I've added a confirmation modal 
  const [confirmationModal, setConfirmationModal] = useState({
    isOpen: false,
    loanId: null,
    newStatus: null,
    applicantName: ''
  });

  // Below are handlers for different confirmationModal related events
  const handleClick = (loanId, newStatus, applicantName) => {
    setConfirmationModal({
      isOpen: true,
      loanId,
      newStatus,
      applicantName
    });
  };

  const handleCancel = () => {
    setConfirmationModal({
      isOpen: false,
      loanId: null,
      newStatus: null,
      applicantName: ''
    });
  };

  const handleConfirm = () => {
    onLoanVerdict(confirmationModal.loanId, confirmationModal.newStatus);
    handleCancel();
  };

  // This could be embedded directly in the return value of this component,
  // I'm doing it this way so the component is less cluttered
  const mappedLoans = loans.map(loan => {
    // This could alternatively use a utility function
    let statusStyle = 'bg-amber-100 text-amber-800';
    if (loan.status === 'Approved')
      statusStyle = 'bg-emerald-100 text-emerald-800';

    if (loan.status === 'Rejected')
      statusStyle = 'bg-red-100 text-red-800';

    return (
      <tr key={loan.application_number} className="table-row">
        <td className="table-cell">
          #{loan.application_number.toString().padStart(4, '0')}
        </td>
        <td className="table-cell">
          {loan.applicant_name}
        </td>
        <td className="table-cell">
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'KWD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }).format(loan.loan_amount)}
        </td>
        <td className="px-6 py-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyle}`}>
            {loan.status}
          </span>
        </td>
        <td className="px-6 py-4">
          {loan.status === 'Pending' ? (
            <div className="flex gap-2">
              <button
                onClick={() => handleClick(loan.application_number, 'Approved', loan.applicant_name)}
                className="btn-approve"
              >
                ✓ Approve
              </button>
              <button
                onClick={() => handleClick(loan.application_number, 'Rejected', loan.applicant_name)}
                className="btn-reject"
              >
                ✕ Reject
              </button>
            </div>
          ) : (
            <span className="text-slate-400 text-xs">Decision Made</span>
          )}
        </td>
      </tr>
    )
  });

  if (loading) {
    return (
      <div className="bg-white rounded border p-8 text-center">
        <div className="spinner-lg mx-auto mb-3"></div>
        <span className="text-slate-600">Loading loan applications...</span>
      </div>
    );
  }

  if (!loans.length) {
    return (
      <div className="bg-white rounded border p-8 text-center">
        <div className="w-12 h-12 mx-auto mb-2 bg-slate-100 rounded-full flex items-center justify-center">
          <span className="text-slate-400 text-xl">📄</span>
        </div>
        <h3 className="font-medium text-slate-900">No loan applications</h3>
        <p className="text-sm text-slate-500 mt-1">No applications found matching your current filter criteria</p>
      </div>
    );
  }

  return (
    <>
      <div className="card-table">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-medium">Loan Applications</h3>
          <span className="px-2 py-1 bg-slate-100 rounded-full text-xs">
            {loans.length} {loans.length === 1 ? 'application' : 'applications'}
          </span>
        </div>

        <table className="w-full">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="table-header">Application ID</th>
              <th className="table-header">Applicant</th>
              <th className="table-header">Amount Requested</th>
              <th className="table-header !px-7">Status</th>
              <th className="table-header">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mappedLoans}
          </tbody>
        </table>
      </div>

      {/* This is a pop-up to confirm the decision made upon the loan application */}
      <ConfirmationModal
        isOpen={confirmationModal.isOpen}
        onClose={handleCancel}
        onConfirm={handleConfirm}
        title={`${confirmationModal.newStatus === 'Approved' ? 'Approve' : 'Reject'} Loan Application`}
        message={`Are you sure you want to ${confirmationModal.newStatus?.toLowerCase()} the loan application for ${confirmationModal.applicantName}?`}
        confirmText={confirmationModal.newStatus === 'Approved' ? 'Approve Application' : 'Reject Application'}
        confirmButtonColor={confirmationModal.newStatus === 'Approved' ? 'green' : 'red'}
      />
    </>
  );
};

export default LoanList;