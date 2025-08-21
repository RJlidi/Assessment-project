import { useState, useEffect } from 'react';
import api from '../services/api';
import LoanForm from '../components/LoanForm';
import LoanList from '../components/LoanList';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState(''); // Empty filter means getting all applications

  const fetchLoans = async (status) => {
    try {
      setLoading(true);
      setError('');
      const { data: loansData } = await api.get(`/loans${status ? `?status=${status}` : ''}`);
      setLoans(loansData);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch loans');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans(statusFilter);
  }, [statusFilter]);

  // The submit handler in LoanForm is what actually does a POST request to create a loan application
  // on the server
  const handleSubmit = newLoan => {
    setLoans([newLoan, ...loans]);
    setShowForm(false);
  };

  // There is no need to check for the actual error status, it's all handled by 
  // the api interceptor in api.js
  const handleLoanVerdict = async (loanId, newStatus) => {
    try {
      await api.put(`/loans/${loanId}/status`, { status: newStatus });
      fetchLoans(statusFilter);
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || 'Failed to change loan status');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded border p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <label htmlFor="status-filter" className="text-sm font-medium">
                Filter:
              </label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-3 py-2 border rounded hover:cursor-pointer focus:ring-1 focus:ring-slate-500"
              >
                <option value="">All Applications</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className={`px-4 py-2 text-sm font-medium rounded ${showForm
                ? 'btn-secondary'
                : 'btn-sm-primary'
                }`}
            >
              {showForm ? '✕ Cancel' : '+ New Application'}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded p-4 flex">
            <strong className="text-red-800">Error:</strong>
            <span className="text-red-700 ml-2">{error}</span>
          </div>
        )}

        {showForm && (
          <LoanForm
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        )}

        <LoanList
          loans={loans}
          loading={loading}
          onLoanVerdict={handleLoanVerdict}
        />
      </main>
    </div>
  );
};


export default Dashboard;