import React, { createContext, useContext, useState, useEffect } from 'react';

const AUTH_KEY = 'shopique_auth';
const USER_KEY = 'shopique_user';
const USERS_KEY = 'shopique_registered_users';

export const VALID_EMAIL = '123@gmail.com';
export const VALID_PASSWORD = '123456';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const loadRegisteredUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const hasDemo = list.some((u) => u.email === VALID_EMAIL);
    if (!hasDemo) {
      list.push({ email: VALID_EMAIL, password: VALID_PASSWORD, name: 'Shopique User' });
      localStorage.setItem(USERS_KEY, JSON.stringify(list));
    }
    return list;
  } catch {
    return [{ email: VALID_EMAIL, password: VALID_PASSWORD, name: 'Shopique User' }];
  }
};

const saveRegisteredUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    const storedUser = localStorage.getItem(USER_KEY);
    if (stored === 'true' && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    }
    loadRegisteredUsers();
    setAuthReady(true);
  }, []);

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = loadRegisteredUsers();
    const account = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!account) {
      return { success: false, error: 'No account found with this email', field: 'email' };
    }
    if (account.password !== password) {
      return { success: false, error: 'Incorrect password. Please try again.', field: 'password' };
    }

    const userData = { email: account.email, name: account.name || 'Shopique User' };
    localStorage.setItem(AUTH_KEY, 'true');
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
    return { success: true };
  };

  const register = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = loadRegisteredUsers();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { success: false, error: 'Email already registered', field: 'email' };
    }
    users.push({ email: normalizedEmail, password, name: name.trim() });
    saveRegisteredUsers(users);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(USER_KEY);
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, authReady, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
