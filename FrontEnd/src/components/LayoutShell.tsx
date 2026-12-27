import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LayoutGrid, User, LogOut, Menu, X, Plus } from 'lucide-react';

interface LayoutShellProps {
  children: React.ReactNode;
  onOpenCreateBoard?: () => void;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({ children, onOpenCreateBoard }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <Link to="/" className="flex items-center space-x-2 text-indigo-600 font-bold text-xl tracking-tight">
            <LayoutGrid className="w-7 h-7" />
            <span>TeamFlow</span>
          </Link>
        </div>

        <div className="flex items-center space-x-3">
          {user ? (
            <>
              {onOpenCreateBoard && (
                <button
                  type="button"
                  onClick={onOpenCreateBoard}
                  className="hidden sm:inline-flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-3 py-1.5 rounded-md transition-colors shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Board</span>
                </button>
              )}
              <Link
                to="/profile"
                className="flex items-center space-x-1.5 text-sm font-medium text-slate-700 hover:text-indigo-600 px-2 py-1 rounded-md transition-colors"
                title="User Profile"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">{user.username}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="p-1.5 text-slate-500 hover:text-red-600 rounded-md transition-colors"
                title="Log out"
                aria-label="Log out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="text-sm font-medium text-slate-700 hover:text-indigo-600 px-3 py-1.5 rounded-md transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 px-3 py-1.5 rounded-md transition-colors shadow-xs"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {user && (
          <aside
            className={`
              fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out md:static md:translate-x-0 pt-16 md:pt-0
              ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            `}
          >
            <nav className="p-4 space-y-1">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
                Workspace
              </div>
              <Link
                to="/boards"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === '/boards' || location.pathname === '/'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>My Boards</span>
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === '/profile'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Account Profile</span>
              </Link>
            </nav>
          </aside>
        )}

        <main className="flex-1 overflow-auto flex flex-col p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};
