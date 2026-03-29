import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedRole = localStorage.getItem('cm_signedin_role');
    const savedEmail = localStorage.getItem('cm_user_email');
    if (savedRole && savedEmail) setUser({ role: savedRole, email: savedEmail });
  }, []);

  const signIn = ({ role, email }) => {
    localStorage.setItem('cm_signedin_role', role);
    localStorage.setItem('cm_user_email', email);
    setUser({ role, email });
  };

  const signOut = () => {
    localStorage.removeItem('cm_signedin_role');
    localStorage.removeItem('cm_user_email');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
