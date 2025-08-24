import React, { useState } from 'react';
import { useAuth } from '../store/auth';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const [username, setU] = useState('');
  const [password, setP] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const { state } = useLocation();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(username, password);
      // điều hướng theo role
      const to = state?.from?.pathname
        || (data.user.role === 'teacher' ? '/dashboard/teacher'
        : data.user.role === 'student' ? '/dashboard/student' : '/');
      nav(to, { replace: true });
    } catch (e) {
      alert('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-sm mx-auto mt-16 bg-white rounded-xl shadow-lg p-8 flex flex-col gap-4"
    >
      <h2 className="text-2xl font-bold mb-2 text-center text-blue-700">Login</h2>
      <input
        placeholder="username"
        value={username}
        onChange={(e) => setU(e.target.value)}
        autoComplete="username"
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setP(e.target.value)}
        autoComplete="current-password"
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow disabled:opacity-50"
      >
        {loading ? '...' : 'Login'}
      </button>
    </form>
  );
}
