import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

const ProtectedRoute = ({ children, requiredRoles }) => {
  const { user } = useAuth(); 
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRoles && user.role && !requiredRoles.includes(user.role)) {
    return (
      <div className="main-content">
        <h2 style={{color: '#ff6961'}}>Acceso Denegado. Permisos insuficientes.</h2>
        <p>Tu rol actual es: **{user.role}**</p>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
