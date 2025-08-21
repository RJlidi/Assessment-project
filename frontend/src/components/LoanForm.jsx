import { useState } from 'react';
import api from '../services/api';

const LoanForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    applicant_name: '',
    loan_amount: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data: loanData } = await api.post('/loans', formData);
      // onSubmit is only going to update the loans state to trigger a re-render and close the form
      onSubmit(loanData);
    } catch (error) {
      setError('Failed to create loan application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-simple mb-5">
      <div className="flex items-center mb-6">
        <span className="text-2xl mr-3">📄</span>
        <h3 className="text-lg font-medium">New Loan Application</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="applicant_name" className="label">
              Applicant Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="applicant_name"
              name="applicant_name"
              value={formData.applicant_name}
              onChange={handleChange}
              required
              disabled={loading}
              maxLength="255"
              className="input-sm"
              placeholder="Enter applicant's full name"
            />
            <small className="text-slate-500">Max 255 chars</small>
          </div>

          <div>
            <label htmlFor="loan_amount" className="label">
              Requested Amount <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">KWD</span>
              <input
                type="number"
                id="loan_amount"
                name="loan_amount"
                value={formData.loan_amount}
                onChange={handleChange}
                required
                disabled={loading}
                min="0.01"
                step="0.01"
                className="input-sm !pl-13"
                placeholder="0.00"
              />
            </div>
            <small className="text-slate-500">Min 0.01</small>
          </div>
        </div>

        {error && (
          <div className="error-box-detailed">
            <strong className="text-red-800">Error: </strong>
            <span className="text-red-700 ml-1">{error}</span>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-sm-primary"
          >
            {loading ? 'Processing...' : 'Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoanForm;