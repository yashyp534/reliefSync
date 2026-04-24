import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    console.log("AuthProvider: Initializing auth listener...");
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log("AuthProvider: Auth state changed. User:", currentUser ? currentUser.uid : "None");
      setUser(currentUser);
      setAuthError(null);
      
      if (currentUser) {
        try {
          console.log("AuthProvider: Fetching user role for", currentUser.uid);
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const userRole = userDoc.data().role;
            console.log("AuthProvider: Role found:", userRole);
            setRole(userRole);
          } else {
            console.warn("AuthProvider: No user document found in Firestore!");
            setRole(null);
            setAuthError("User profile not found in database.");
          }
        } catch (error) {
          console.error("AuthProvider: Error fetching role:", error);
          setRole(null);
          setAuthError(error.message || "Failed to fetch user role. You may be offline.");
        }
      } else {
        setRole(null);
      }
      
      console.log("AuthProvider: Setting loading to false");
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    role,
    loading,
    authError
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
          <p className="text-slate-500 font-medium animate-pulse">Initializing ReliefSync...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
