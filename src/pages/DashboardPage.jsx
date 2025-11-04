import React from 'react';
import { useAuth, ROLES } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function DashboardPage() {
  const { user } = useAuth();
  
  if (!user) {
    return <h1>Cargando...</h1>;
  }

  return (
    <div className="dashboard-page">
      <h1 style={{color: '#ffcc00'}}>Panel de Control de Goles </h1>
      
      <div className="card-info">
        <p>¡Bienvenido, **{user.role}**!</p>
        
        {user.role === ROLES.SUPER_ADMIN && (
          <div className="role-message super-admin">
            <h3>Nivel: Super Administrador (Acceso Total CRUD)</h3>
            <p>Puedes crear, leer, actualizar y eliminar cualquier gol del dataset.</p>
            <Link to="/admin-crud"><button>Ir a Gestión CRUD Total</button></Link>
          </div>
        )}

        {user.role === ROLES.OPERATOR && (
          <div className="role-message operator">
            <h3>Nivel: Operador (Acceso Limitado)</h3>
            <p>Solo tienes permisos para ver y editar campos específicos del dataset.</p>
            <button disabled>Ir a Gestión de Operador (Próximamente)</button>
          </div>
        )}
      </div>

    </div>
  );
}

export default DashboardPage;