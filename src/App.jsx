import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import MrDashboard from './pages/MrDashboard';
import OrderManagement from './pages/OrderManagement';

function App() {
  const [user, setUser] = useState(() => {
    // Persist login across page refreshes via sessionStorage
    const saved = sessionStorage.getItem('homoeolink_user');
    return saved ? JSON.parse(saved) : null;
  });

  const navigate = useNavigate();

  const handleLoginSuccess = (role, id) => {
    const userData = { role, id };
    setUser(userData);
    sessionStorage.setItem('homoeolink_user', JSON.stringify(userData));

    // Redirect to correct dashboard based on role
    if (role === 'mr') {
      navigate('/mr/dashboard');
    } else if (role === 'deo' || role === 'order') {
      navigate('/deo/order-management');
    }
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem('homoeolink_user');
    navigate('/');
  };

  return (
    <Routes>
      {/* Public route — Login */}
      <Route
        path="/"
        element={
          user
            ? <Navigate to={user.role === 'mr' ? '/mr/dashboard' : '/deo/order-management'} replace />
            : <Home onLoginSuccess={handleLoginSuccess} />
        }
      />

      {/* MR Routes */}
      <Route
        path="/mr/*"
        element={
          user?.role === 'mr'
            ? <MrDashboard userId={user.id} onLogout={handleLogout} />
            : <Navigate to="/" replace />
        }
      />

      {/* DEO / Order Routes */}
      <Route
        path="/deo/*"
        element={
          (user?.role === 'deo' || user?.role === 'order')
            ? <OrderManagement userId={user.id} onLogout={handleLogout} />
            : <Navigate to="/" replace />
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
