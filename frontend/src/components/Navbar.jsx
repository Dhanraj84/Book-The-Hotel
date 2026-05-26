import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Compass, User, LogOut, Menu, X, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    setDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-brand-900 tracking-tight">
              <Compass className="w-8 h-8 text-brand-600 animate-spin-slow" />
              <span>Make <span className="text-brand-500">the Trip</span></span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${
                isActive('/') ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/hotels"
              className={`font-medium transition-colors ${
                isActive('/hotels') ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
              }`}
            >
              Find Stays
            </Link>
          </div>

          {/* User Auth Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 hover:border-brand-500 hover:bg-brand-50/50 transition-all duration-200 focus:outline-none"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-slate-700 font-medium text-sm max-w-[120px] truncate">
                    {user.name}
                  </span>
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)}></div>
                    <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-100 shadow-xl py-2 z-20 animate-fade-in origin-top-right">
                      <div className="px-4 py-2 border-b border-slate-50">
                        <p className="text-xs text-slate-400">Signed in as</p>
                        <p className="text-sm font-semibold text-slate-800 truncate">{user.email}</p>
                      </div>

                      <Link
                        to="/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand-600 transition-colors"
                      >
                        <Briefcase className="w-4 h-4" />
                        My Bookings
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-slate-600 hover:text-brand-600 font-medium px-4 py-2 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-brand-600 hover:bg-brand-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md shadow-brand-600/10 hover:shadow-brand-700/25 transition-all duration-200"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Hamburger Menu Icon (Mobile) */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2 rounded-lg hover:bg-slate-50 hover:text-brand-600 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-4 space-y-2 shadow-inner">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={`block px-3 py-2.5 rounded-xl font-medium ${
              isActive('/') ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Home
          </Link>
          <Link
            to="/hotels"
            onClick={() => setIsOpen(false)}
            className={`block px-3 py-2.5 rounded-xl font-medium ${
              isActive('/hotels') ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Find Stays
          </Link>

          <hr className="border-slate-100 my-2" />

          {user ? (
            <div className="space-y-1">
              <div className="px-3 py-2">
                <p className="text-xs text-slate-400">Account</p>
                <p className="text-sm font-semibold text-slate-700">{user.name}</p>
              </div>
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50"
              >
                <Briefcase className="w-4 h-4" />
                My Bookings
              </Link>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 text-left"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-center text-slate-600 hover:bg-slate-50 font-medium px-4 py-2.5 rounded-xl border border-slate-200"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="text-center bg-brand-600 hover:bg-brand-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
