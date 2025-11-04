import React from 'react';
import LoginForm from '../components/LoginForm';

function LoginPage() {
  return (
    <div className="login-page">
      <h1 style={{textAlign: 'center', color: '#ffcc00'}}>Acceso al Sistema de Goles</h1>
      <LoginForm />
    </div>
  );
}

export default LoginPage;
