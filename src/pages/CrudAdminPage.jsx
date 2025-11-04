import React, { useState } from 'react';
import { useGoals } from '../context/GoalsContext';
import { useAuth, ROLES } from '../context/AuthContext';
import GoalForm from '../components/GoalForm';

function CrudAdminPage() {
  const { goals, isLoading, deleteGoal } = useGoals();
  const { user, ROLES } = useAuth();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentGoal, setCurrentGoal] = useState(null);

  if (isLoading) {
    return <h1 style={{color: '#ffcc00'}}>Cargando Dashboard de Gestión...</h1>;
  }


  const handleEdit = (goal) => {
    setCurrentGoal(goal);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setCurrentGoal(null); 
    setIsModalOpen(true);
  };

  const handleDelete = (goalId) => {
    if (user.role === ROLES.SUPER_ADMIN && window.confirm("¿Estás seguro de que quieres eliminar este gol? Esta acción no se puede deshacer.")) {
      deleteGoal(goalId);
    } else if (user.role !== ROLES.SUPER_ADMIN) {
      alert("Acceso denegado: Solo el Super Administrador puede eliminar registros.");
    }
  };

  const keys = ['id', 'date', 'opponent', 'home_team', 'away_team', 'competition'];
  
  return (
    <div className="crud-admin-page">
      <h1 style={{color: '#ffcc00'}}>Gestión de Datos (Rol: {user.role})</h1>
      
      <button onClick={handleCreate} className="create-btn">
        ⚽ Añadir Nuevo Gol
      </button>

      <div style={{ overflowX: 'auto' }}>
        <table className="goals-table">
          <thead>
            <tr>
              {keys.map(key => <th key={key}>{key.toUpperCase().replace(/_/g, ' ')}</th>)}
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {goals.map((goal) => (
              <tr key={goal.id}>
                {keys.map(key => (
                  <td key={key}>{goal[key] && goal[key].toString().substring(0, 20)}</td>
                ))}
                
                <td className="crud-actions">
                  <button onClick={() => handleEdit(goal)} className="edit-btn">
                    ✏️ Editar
                  </button>
                  
                  {user.role === ROLES.SUPER_ADMIN && (
                    <button onClick={() => handleDelete(goal.id)} className="delete-btn">
                      🗑️ Eliminar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <GoalForm 
          goalToEdit={currentGoal} 
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}

export default CrudAdminPage;