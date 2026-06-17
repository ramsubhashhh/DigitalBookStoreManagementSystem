// context/AuthContext.jsx
// Global state management for authentication using React Context API

import { createContext, useContext, useState } from 'react';

// Create a context (like a global variable accessible everywhere)
const AuthContext = createContext();

// AuthProvider - wraps the whole app so all components can access auth state
export const AuthProvider = ({ children }) => {
  // Get user info from sessionStorage
  const [userInfo, setUserInfo] = useState(
    sessionStorage.getItem('userInfo')
      ? JSON.parse(sessionStorage.getItem('userInfo'))
      : null
  );

  // login - saves user info to state AND sessionStorage
  const login = (data) => {
    setUserInfo(data);
    sessionStorage.setItem('userInfo', JSON.stringify(data));
  };

  // logout - removes user info from state AND sessionStorage
  const logout = () => {
    setUserInfo(null);
    sessionStorage.removeItem('userInfo');
  };

  return (
    // Provide userInfo, login, logout to all child components
    <AuthContext.Provider value={{ userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily use auth context in any component
export const useAuth = () => useContext(AuthContext);






