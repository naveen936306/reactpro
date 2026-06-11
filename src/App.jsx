import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';
import Welcome from './components/Welcome';
import Dashboard from './pages/Dashboard';

function App() {
  const navigate = useNavigate();
  const [driver, setDriver] = useState(() => {
    try {
      const saved = localStorage.getItem('driver');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const handleLoginSuccess = (driverData) => {
    setDriver(driverData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('driver');
    setDriver(null);
    toast.success("Logged out successfully");
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Toaster position="top-right" />

      <Header driver={driver} onLogout={handleLogout} />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={driver ? <Navigate to="/dashboard" replace /> : <Welcome />} />
          <Route
            path="/login"
            element={
              driver ? <Navigate to="/dashboard" replace /> : <Login onLoginSuccess={handleLoginSuccess} />
            }
          />
          <Route
            path="/dashboard"
            element={
              driver ? <Dashboard driver={driver} onLogout={handleLogout} /> : <Navigate to="/login" replace />
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
export default App;