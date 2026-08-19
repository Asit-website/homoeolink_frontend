import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Snackbar, Alert } from '@mui/material';
import Home from './pages/Home';
import MrDashboard from './pages/MrDashboard';
import OrderManagement from './pages/OrderManagement';

function App() {
  const [user, setUser] = useState(() => {
    // Persist login across page refreshes via sessionStorage
    const saved = sessionStorage.getItem('homoeolink_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const navigate = useNavigate();

  const handleLoginSuccess = (role, id, name, paymentManagementAccess, dbId, photoUrl, orderManagementAccess) => {
    const userData = { role, id, name, paymentManagementAccess, dbId, photoUrl, orderManagementAccess };
    setUser(userData);
    sessionStorage.setItem('homoeolink_user', JSON.stringify(userData));

    setToast({
      open: true,
      message: `Login successful! Welcome back, ${name || id}.`,
      severity: 'success'
    });

    // Redirect to correct dashboard based on role
    if (role === 'mr') {
      navigate('/mr/dashboard');
    } else if (role === 'payment_management') {
      navigate('/deo/payment-management');
    } else if (role === 'admin' && !orderManagementAccess) {
      // Admin without order management access — redirect to payment if they have it, else party
      if (paymentManagementAccess) {
        navigate('/deo/payment-management');
      } else {
        navigate('/deo/party-customer');
      }
    } else if (['master_admin', 'admin', 'order_processing', 'digital_user', 'deo', 'order'].includes(role)) {
      navigate('/deo/order-management');
    }
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem('homoeolink_user');
    setToast({
      open: true,
      message: 'Logged out successfully. See you again!',
      severity: 'info'
    });
    navigate('/');
  };

  const handleProfileSaved = (name, photoUrl) => {
    setUser(previousUser => {
      const updatedUser = { ...previousUser, name, photoUrl };
      sessionStorage.setItem('homoeolink_user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  return (
    <>
      <Routes>
        {/* Public route — Login */}
        <Route
          path="/"
          element={
            user
              ? <Navigate to={
                  user.role === 'mr' ? '/mr/dashboard' :
                  user.role === 'payment_management' ? '/deo/payment-management' :
                  (user.role === 'admin' && !user.orderManagementAccess) ? (
                    user.paymentManagementAccess ? '/deo/payment-management' : '/deo/party-customer'
                  ) :
                  '/deo/order-management'
                } replace />
              : <Home onLoginSuccess={handleLoginSuccess} />
          }
        />

        {/* MR Routes */}
        <Route
          path="/mr/*"
          element={
            user?.role === 'mr'
              ? <MrDashboard userId={user.id} userName={user.name} userPhotoUrl={user.photoUrl} dbId={user.dbId} onLogout={handleLogout} />
              : <Navigate to="/" replace />
          }
        />

        {/* DEO / Order Routes */}
        <Route
          path="/deo/*"
          element={
            (user && ['master_admin', 'admin', 'order_processing', 'payment_management', 'digital_user', 'deo', 'order'].includes(user.role))
              ? <OrderManagement userId={user.id} userName={user.name} userPhotoUrl={user.photoUrl} userRole={user.role} paymentManagementAccess={user.paymentManagementAccess} orderManagementAccess={user.orderManagementAccess} dbId={user.dbId} onLogout={handleLogout} onProfileSaved={handleProfileSaved} showToast={(msg, sev) => setToast({ open: true, message: msg, severity: sev || 'success' })} />
              : <Navigate to="/" replace />
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Toast Notifications */}
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setToast(prev => ({ ...prev, open: false }))} 
          severity={toast.severity} 
          variant="filled"
          sx={{ width: '100%', fontWeight: 700, borderRadius: 2, fontSize: '0.85rem' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default App;
