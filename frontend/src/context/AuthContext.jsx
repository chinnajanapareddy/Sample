import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => JSON.parse(localStorage.getItem('edubot-auth') || 'null'));

  const login = (payload) => {
    setAuth(payload);
    localStorage.setItem('edubot-auth', JSON.stringify(payload));
  };

  const logout = () => {
    setAuth(null);
    localStorage.removeItem('edubot-auth');
  };

  const value = useMemo(() => ({ auth, login, logout }), [auth]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
