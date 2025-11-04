import React from 'react';
import { useGoals } from '../context/GoalsContext'; 
function StatsPage() {
  const { goals, isLoading, error } = useGoals();

  if (isLoading) {
    return <h1 style={{color: '#ffcc00'}}>Cargando Datos de Goles de Messi... ⚽</h1>;
  }

  if (error) {
    return <h1 style={{color: 'red'}}>Error al cargar datos: {error}</h1>;
  }
  
  if (goals.length === 0) {
      return <h1 style={{color: '#ffcc00'}}>No se encontraron datos de goles.</h1>;
  }


  const keys = Object.keys(goals[0] || {}).slice(0, 10);
  const displayGoals = goals.slice(0, 10);


  return (
    <div className="stats-page">
      <h1>Estadísticas Completas de Goles ({goals.length} Registros)</h1>
      <p>Mostrando las primeras {displayGoals.length} filas y {keys.length} columnas del dataset:</p>

      <div style={{ overflowX: 'auto' }}> 
        <table className="goals-table">
          <thead>
            <tr>
              {keys.map(key => <th key={key}>{key.toUpperCase().replace(/_/g, ' ')}</th>)}
            </tr>
          </thead>
          <tbody>
            {displayGoals.map((goal, index) => (
              <tr key={index}>
                {keys.map(key => <td key={key + index}>{goal[key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StatsPage;
