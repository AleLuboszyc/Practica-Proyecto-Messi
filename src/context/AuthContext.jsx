import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

//ROLES DEL PROYECTO
export const ROLES = {
  SUPER_ADMIN: 'SuperAdmin',
  OPERATOR: 'Operador',
  GUEST: 'Invitado'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 

  const login = (role) => {
    setUser({ role: role });
  };

  const logout = () => {
    setUser(null);
  };

  //FUNCION PARA CHEQUEAR QUE EL USUARIO ESTE LOGUEADO
  const hasPermission = (requiredRoles) => {
    if (!user) return false;
    return requiredRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, ROLES, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

//EL FAMOSO HOOK DE REACT
export const useAuth = () => useContext(AuthContext);