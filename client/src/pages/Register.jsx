import React, { useState } from 'react';
import { useAuth } from '../store/auth';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const { register, login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({
    username: '', password: '', displayName: '', role: 'student'
  });

  const submit = async (e) => {
    e.preventDefault();
    await register(form); 
    try {
      await login(form.username, form.password);
      alert('Tạo tài khoản thành công! Đã tự động đăng nhập.');
      nav('/');
    } catch (err) {
      alert('Đăng ký thành công nhưng đăng nhập tự động thất bại.');
      nav('/login');
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-lg mx-auto mt-16 bg-white rounded-xl shadow-lg p-8 flex flex-col gap-4"
    >
      <h2 className="text-2xl font-bold mb-2 text-center text-blue-700">Register</h2>
      <input
        placeholder="Display name"
        value={form.displayName}
        onChange={(e) => setForm({ ...form, displayName: e.target.value })}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <label className="flex flex-col gap-1 font-medium">
        Role:
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
      </label>
      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow mt-2"
      >
        Register
      </button>
    </form>
  );
}
