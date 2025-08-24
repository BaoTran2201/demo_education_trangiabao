
import React from 'react';
import Navbar from './components/Navbar.jsx';
import AppRoutes from './routes.jsx';

export default function App() {
  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '16px' }}>
        <AppRoutes />
      </div>
    </div>
  );
}
