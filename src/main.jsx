import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; 
import { AuthProvider } from './context/AuthContext.jsx'; 
import { GoalsProvider } from './context/GoalsContext.jsx'; // 👈 ¡IMPORTACIÓN AÑADIDA!

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <GoalsProvider>
        <App />
      </GoalsProvider>
    </AuthProvider>
  </React.StrictMode>,
);