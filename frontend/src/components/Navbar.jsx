import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <img
              src="/company_logo.png"
              alt="Company Logo"
              className="h-12 w-12 object-contain"
            />
            <h1 className="ml-4 text-xl font-semibold">Loan Management Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
            <div>
              <div className="text-sm font-medium">{user?.username}</div>
              <div className="text-xs text-slate-500">Branch Manager</div>
            </div>
            <button
              onClick={logout}
              className="btn-secondary"
            >
              ← Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;