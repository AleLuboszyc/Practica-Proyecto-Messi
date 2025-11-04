import React, { createContext, useState, useContext, useEffect } from 'react';
import Papa from 'papaparse';
import { v4 as uuidv4 } from 'uuid'; 

//AL NO TENER LA BASE DEFINIDA IMPORTAMOS EL CSV DE UN DATA SET, RECORDAR QUE HAY QUE HACER 2 INSTALACIONES PREVIAS.
import goalsData from '../assets/dataset_messi.csv?url';

const GoalsContext = createContext(null);

export const GoalsProvider = ({ children }) => {
  const [goals, setGoals] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [error, setError] = useState(null);

  //EL USEFFECT CARGA LOS DATOS DEL CSV
  useEffect(() => {
    Papa.parse(goalsData, {
      download: true,   
      header: true,     
      dynamicTyping: true, 
      skipEmptyLines: true,
      complete: (results) => {
        const processedData = results.data.map((goal, index) => ({
          id: goal.id || uuidv4(), 
          ...goal
        }));

        setGoals(processedData);
        setIsLoading(false);
      },
      error: (err) => {
        console.error("Error al cargar el dataset:", err);
        setError("Error al cargar los datos de Messi.");
        setIsLoading(false);
      }
    });
  }, []); 


 
  const addGoal = (newGoal) => {
    const goalWithId = { ...newGoal, id: uuidv4() }; 
    setGoals(prevGoals => [goalWithId, ...prevGoals]);
    return true; 
  };


  const updateGoal = (updatedGoal) => {
    setGoals(prevGoals =>
      prevGoals.map(goal =>
        goal.id === updatedGoal.id ? updatedGoal : goal
      )
    );
    return true; 
  };

 
  const deleteGoal = (goalId) => {
    setGoals(prevGoals => prevGoals.filter(goal => goal.id !== goalId));
    return true; 
  };

  const contextValue = {
    goals,
    isLoading,
    error,
    addGoal,
    updateGoal,
    deleteGoal,
  };

  return (
    <GoalsContext.Provider value={contextValue}>
      {error ? <div style={{ color: 'red', textAlign: 'center' }}>Error: {error}</div> : children}
    </GoalsContext.Provider>
  );
};

export const useGoals = () => useContext(GoalsContext);
