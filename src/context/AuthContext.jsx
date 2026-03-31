import { createContext, useState, useEffect } from 'react';
import { getSession, signIn as authSignIn, signUp as authSignUp, signOut as authSignOut } from '../services/auth.service';
import { USE_MOCK_DATA } from '../utils/constants';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    try {
      const { session } = await getSession();
      setUser(session?.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(email, password) {
    const { user: loggedUser, error } = await authSignIn(email, password);
    if (error) throw error;
    setUser(loggedUser);
    return loggedUser;
  }

  async function signup(email, password, fullName) {
    const { user: newUser, error } = await authSignUp(email, password, fullName);
    if (error) throw error;
    setUser(newUser);
    return newUser;
  }

  async function logout() {
    await authSignOut();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
