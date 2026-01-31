// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx'; // .jsx extension if you renamed
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Home from './pages/Home';
import ThirtyDays from './pages/ThirtyDays';
import Monthly from './pages/Monthly';          // ← if you plan to use it
import DayDetail from './pages/DayDetail';
// import Navbar from './components/Navbar';    // Uncomment when ready

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* Optional: Add <Navbar /> here if you want it on ALL pages */}
        {/* <Navbar /> */}

        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes – only accessible when logged in */}
          <Route element={<ProtectedRoute />}>
            {/* Redirect root "/" to home */}
            <Route path="/" element={<Navigate to="/home" replace />} />

            <Route path="/home" element={<Home />} />
            <Route path="/thirty-days" element={<ThirtyDays />} />
            <Route path="/monthly" element={<Monthly />} />
            <Route path="/day-detail/:day" element={<DayDetail />} />

            {/* Catch-all inside protected → redirect to home */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Route>

          {/* Global 404 for when not logged in & invalid URL */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;