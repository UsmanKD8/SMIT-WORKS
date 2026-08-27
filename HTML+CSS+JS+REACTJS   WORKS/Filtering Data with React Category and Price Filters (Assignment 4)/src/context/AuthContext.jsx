import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const authUnavailable = () => Promise.reject(new Error('Firebase authentication is not configured yet. Add the values from .env.example.'));
  const signup = (email, password) => auth ? createUserWithEmailAndPassword(auth, email, password) : authUnavailable();
  const login = (email, password) => auth ? signInWithEmailAndPassword(auth, email, password) : authUnavailable();
  const logout = () => auth ? signOut(auth) : Promise.resolve();

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout }}>
      {!authLoading && children}
    </AuthContext.Provider>
  );
};