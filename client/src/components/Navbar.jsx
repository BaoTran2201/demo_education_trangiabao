import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/auth';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-20 bg-white border-b border-gray-100 shadow-sm py-2 px-4">
      <div className="max-w-5xl mx-auto flex items-center gap-6">
        <Link to="/" className="font-bold text-xl text-blue-700 hover:text-blue-900">English 1-1</Link>
        <Link to="/teachers" className="text-gray-700 hover:text-blue-600 transition">Teachers</Link>
        <Link to="/packages" className="text-gray-700 hover:text-blue-600 transition">Packages</Link>
        <div className="ml-auto flex items-center gap-4">
          {auth?.user?.role === 'student' && (
            <Link to="/dashboard/student" className="text-gray-700 hover:text-blue-600 transition">My Dashboard</Link>
          )}
          {auth?.user?.role === 'teacher' && (
            <Link to="/dashboard/teacher" className="text-gray-700 hover:text-blue-600 transition">Teacher Dashboard</Link>
          )}
          {!auth && <Link to="/login" className="text-gray-700 hover:text-blue-600 transition">Login</Link>}
          {!auth && <Link to="/register" className="text-gray-700 hover:text-blue-600 transition">Register</Link>}
          {auth && (
            <>
              <span className="text-sm text-gray-600 font-medium flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" /></svg>
                Hi, {auth.user?.displayName}
              </span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded font-semibold text-sm shadow-sm transition"
              >Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
