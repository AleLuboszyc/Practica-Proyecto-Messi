import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

//IMPORTACIONES
import NavBar from './components/NavBar';
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import StatsPage from './pages/StatsPage'; 
import DashboardPage from './pages/DashboardPage';
import CrudAdminPage from './pages/CrudAdminPage'; 
import ProtectedRoute from './components/ProtectedRoute'; 
import { useAuth, ROLES } from './context/AuthContext'; 

import './App.css'; 

function AppWrapper() {
  const location = useLocation();
  const { user } = useAuth();

  React.useEffect(() => {
    let backgroundClass = '';
    const path = location.pathname;

    if (path === '/') {
      backgroundClass = 'home-background'; 
    } else if (path === '/stats') {
      backgroundClass = 'stats-background'; 
    } else if (path === '/login') {
      backgroundClass = 'login-background'; 
    } else if (path.startsWith('/dashboard') || path.startsWith('/admin-crud')) {
      backgroundClass = 'dashboard-background';
    }
    
    document.body.className = backgroundClass;
    
  }, [location.pathname]);

  return (
    <>
      <NavBar /> 
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/stats" element={<StatsPage />} />

          
          <Route path="/dashboard" element={
            <ProtectedRoute requiredRoles={[ROLES.SUPER_ADMIN, ROLES.OPERATOR]}>
              <DashboardPage /> 
            </ProtectedRoute>
          } />

          <Route path="/admin-crud" element={
            <ProtectedRoute requiredRoles={[ROLES.SUPER_ADMIN]}>
              <CrudAdminPage /> 
            </ProtectedRoute>
          } />

          <Route path="*" element={
            <div className="main-content">
              <h2>404 - ¡Balón perdido! Página no encontrada</h2>
            </div>
          } />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;