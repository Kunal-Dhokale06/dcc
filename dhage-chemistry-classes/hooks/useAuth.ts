'use client';

import { useState, useEffect } from 'react';
import { auth, isFirebaseEnabled } from '@/lib/firebase';
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser 
} from 'firebase/auth';

interface UserSession {
  email: string;
}

export function useAuth() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 1. Firebase Authentication Listener
    if (isFirebaseEnabled && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser && firebaseUser.email) {
          setUser({ email: firebaseUser.email });
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    }

    // 2. Local Fallback Session Listener
    if (typeof window !== 'undefined') {
      const localUser = localStorage.getItem('auth_session');
      if (localUser) {
        try {
          setUser(JSON.parse(localUser));
        } catch (e) {
          localStorage.removeItem('auth_session');
        }
      }
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setError(null);
    setLoading(true);

    if (isFirebaseEnabled && auth) {
      try {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        if (credential.user && credential.user.email) {
          setUser({ email: credential.user.email });
          setLoading(false);
          return true;
        }
      } catch (err: any) {
        console.error('Firebase Login Error:', err);
        setError(err.message || 'Invalid credentials');
        setLoading(false);
        return false;
      }
    }

    // Mock Login Credentials
    if (email === 'admin@dhagechemistry.com' && password === 'chemistrypass123') {
      const session = { email };
      localStorage.setItem('auth_session', JSON.stringify(session));
      setUser(session);
      setLoading(false);
      return true;
    } else {
      setError('Invalid email or password. Use: admin@dhagechemistry.com / chemistrypass123');
      setLoading(false);
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    setLoading(true);
    if (isFirebaseEnabled && auth) {
      try {
        await signOut(auth);
      } catch (err) {
        console.error('Firebase Logout Error:', err);
      }
    }
    
    // Clear mock session
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_session');
    }
    setUser(null);
    setLoading(false);
  };

  return { user, loading, error, login, logout };
}
