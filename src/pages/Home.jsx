import React from 'react';
import { useAuth } from '../context/AuthContext'; 

function Home() {
  const { user } = useAuth();

  return (
    <div className="home-page">
      <h1 style={{fontSize: '3em', color: '#77dd77'}}>Lionel Messi: La Leyenda de los Goles 🐐</h1>
      <p style={{fontSize: '1.2em'}}>Bienvenido a nuestro proyecto de dataset con datos del mas grande de todos los tiempos.</p>

      {user ? (
        <p style={{marginTop: '20px', padding: '10px', border: '1px solid #77dd77', borderRadius: '5px'}}>
          ¡Hola, usuario con rol **{user.role}**! Navega a <a href="/dashboard" style={{color: '#ffcc00'}}>Dashboard</a> para ver contenido protegido.
        </p>
      ) : (
        <p style={{marginTop: '20px', padding: '10px', border: '1px solid #ffcc00', borderRadius: '5px'}}>
          Selecciona la sección de <a href="/login" style={{color: '#ffcc00'}}>Ingreso</a> para ingresar.
        </p>
      )}

    </div>
  );  
}

export default Home;
