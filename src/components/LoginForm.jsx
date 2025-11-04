import React from 'react';
import { useAuth } from '../context/AuthContext'; 
import { useNavigate } from 'react-router-dom'; 
import './LoginForm.css'; 

function LoginForm() {
  const { login, ROLES, user, logout } = useAuth(); 
  const navigate = useNavigate();

  //USAR UN IF PARA MOSTRAR LA SESSION DEL USUARIO
  if (user) {
    return (
      <div className="login-form">
        <h2 style={{color: '#77dd77'}}>Sesión Iniciada</h2>
        <p>Tu rol actual es: {user.role}. Puedes acceder al Dashboard.</p>
        <button onClick={logout}>Cerrar Sesión</button>
      </div>
    );
  }

  //LOGIN CON ROLES
  const handleLogin = (role) => {
    login(role); 
    console.log(`Ingreso exitoso como ${role}`);
    navigate('/dashboard'); 
  };

  return (
    <div className="login-form">
      <h2>Ingreso</h2>
      <p>Selecciona tu nivel de permiso:</p>
      
      <div className="login-buttons">
        <button onClick={() => handleLogin(ROLES.SUPER_ADMIN)} style={{ marginRight: '10px' }}>
          Ingresar como SuperAdmin
        </button>
        
        <button onClick={() => handleLogin(ROLES.OPERATOR)} style={{ marginRight: '10px' }}>
          Ingresar como Operador
        </button>

        <button onClick={() => handleLogin(ROLES.GUEST)}>
          Invitado (Sin Permisos un Cristino Ronaldo)
        </button>
      </div>
    </div>
  );
}

export default LoginForm;