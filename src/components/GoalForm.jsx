import React, { useState, useEffect } from 'react';
import { useGoals } from '../context/GoalsContext';

function GoalForm({ goalToEdit, onClose }) {
  const { addGoal, updateGoal } = useGoals();
  const isEditing = !!goalToEdit;

  //CUATRO CAMPOS PARA EL CRUD
  const [formData, setFormData] = useState({
    id: isEditing ? goalToEdit.id : null,
    date: goalToEdit?.date || new Date().toISOString().substring(0, 10), 
    opponent: goalToEdit?.opponent || '',
    home_team: goalToEdit?.home_team || '',
    away_team: goalToEdit?.away_team || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      updateGoal(formData);
      alert('Gol actualizado con éxito.');
    } else {
      addGoal(formData);
      alert('Nuevo gol creado con éxito.');
    }
    onClose(); 
  };

  return (
    <div className="modal-overlay">
      <div className="goal-form-modal">
        <h3>{isEditing ? 'Editar Gol Existente' : 'Añadir Nuevo Gol'}</h3>
        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label>Fecha:</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Oponente:</label>
            <input
              type="text"
              name="opponent"
              value={formData.opponent}
              onChange={handleChange}
              placeholder="Ej: Real Madrid"
              required
            />
          </div>

          <div className="form-group">
            <label>Equipo Local:</label>
            <input
              type="text"
              name="home_team"
              value={formData.home_team}
              onChange={handleChange}
              placeholder="Ej: Barcelona"
              required
            />
          </div>

          <div className="form-group">
            <label>Equipo Visitante:</label>
            <input
              type="text"
              name="away_team"
              value={formData.away_team}
              onChange={handleChange}
              placeholder="Ej: Juventus"
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancelar
            </button>
            <button type="submit" className="save-btn">
              {isEditing ? 'Guardar Cambios' : 'Crear Gol'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GoalForm;