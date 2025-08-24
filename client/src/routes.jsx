
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import TeachersList from './pages/TeachersList.jsx';
import TeacherDetail from './pages/TeacherDetail.jsx';
import BookTrial from './pages/BookTrial.jsx';
import Packages from './pages/Packages.jsx';
import Checkout from './pages/Checkout.jsx';
import DashboardStudent from './pages/DashboardStudent.jsx';
import DashboardTeacher from './pages/DashboardTeacher.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Protected from './components/Protected.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/teachers" element={<TeachersList />} />
      <Route path="/teachers/:id" element={<TeacherDetail />} />
      <Route
        path="/book-trial/:teacherId"
        element={
          <Protected>
            <BookTrial />
          </Protected>
        }
      />
      <Route path="/packages" element={<Packages />} />
      <Route
        path="/checkout/:packageId"
        element={
          <Protected roles={['student']}>
            <Checkout />
          </Protected>
        }
      />
      <Route
        path="/dashboard/student"
        element={
          <Protected roles={['student']}>
            <DashboardStudent />
          </Protected>
        }
      />
      <Route
        path="/dashboard/teacher"
        element={
          <Protected roles={['teacher']}>
            <DashboardTeacher />
          </Protected>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
