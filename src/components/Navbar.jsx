import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './NavBar.css'; 

function NavBar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  //FUNCION PARA LOS BTN DE TEXTO ^^
  const authButtonContent = user 
    ? `Salir (${user.role})` 
    : 'Ingreso';

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">⚽ Messi Goles</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        
        
        <li><Link to="/stats">Estadísticas</Link></li>
        
        {user && (
          <li><Link to="/dashboard">Dashboard</Link></li>
        )}

        <li className="auth-button">
          {user ? (
            <button onClick={logout} className="logout-btn">
              {authButtonContent}
            </button>
          ) : (
            <Link to="/login" className={`login-link ${location.pathname === '/login' ? 'active' : ''}`}>
              {authButtonContent}
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;