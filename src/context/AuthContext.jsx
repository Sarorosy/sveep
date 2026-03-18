import React, { createContext, useContext, useState, useEffect } from "react";
import { get, set, del } from "idb-keyval";

// Keys used in IndexedDB
const IDB_AUTH_USER_KEY = "sveep_auth_user";
const IDB_AUTH_TYPE_KEY = "sveep_auth_type";

/**
 * User types:
 *  - "public"      → General citizen / public user
 *  - "student"     → Student user
 *  - "college"     → College-level user
 *  - "department"  → Department-level user
 */
export const USER_TYPES = {
  PUBLIC: "public",
  STUDENT: "student",
  COLLEGE: "college",
  DEPARTMENT: "department",
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // one of USER_TYPES
  const [loading, setLoading] = useState(true);

  // On mount, rehydrate auth state from IndexedDB
  useEffect(() => {
    const loadAuth = async () => {
      try {
        const [savedUser, savedType] = await Promise.all([
          get(IDB_AUTH_USER_KEY),
          get(IDB_AUTH_TYPE_KEY),
        ]);
        if (savedUser && savedType) {
          setUser(savedUser);
          setUserType(savedType);
        }
      } catch (err) {
        console.error("Failed to load auth from IndexedDB:", err);
      } finally {
        setLoading(false);
      }
    };
    loadAuth();
  }, []);

  /**
   * Login — persist user data & type to IndexedDB + state.
   * @param {object} userData  - The user object (id, name, token, etc.)
   * @param {"public"|"student"|"college"|"department"} type - User type
   */
  const login = async (userData, type) => {
    if (!Object.values(USER_TYPES).includes(type)) {
      throw new Error(`Invalid user type: "${type}". Must be one of: ${Object.values(USER_TYPES).join(", ")}`);
    }
    await set(IDB_AUTH_USER_KEY, userData);
    await set(IDB_AUTH_TYPE_KEY, type);
    setUser(userData);
    setUserType(type);
  };

  /**
   * Logout — clear user data from IndexedDB + state.
   */
  const logout = async () => {
    await del(IDB_AUTH_USER_KEY);
    await del(IDB_AUTH_TYPE_KEY);
    setUser(null);
    setUserType(null);
  };

  /**
   * Update user data in IndexedDB + state (e.g. after profile edit).
   */
  const updateUser = async (updatedData) => {
    const merged = { ...user, ...updatedData };
    await set(IDB_AUTH_USER_KEY, merged);
    setUser(merged);
  };

  // Convenience booleans
  const isAuthenticated = !!user;
  const isPublic = userType === USER_TYPES.PUBLIC;
  const isStudent = userType === USER_TYPES.STUDENT;
  const isCollege = userType === USER_TYPES.COLLEGE;
  const isDepartment = userType === USER_TYPES.DEPARTMENT;

  const value = {
    user,
    userType,
    loading,
    isAuthenticated,
    isPublic,
    isStudent,
    isCollege,
    isDepartment,
    login,
    logout,
    updateUser,
    USER_TYPES,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to access auth context.
 * Must be used within an <AuthProvider>.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return context;
};

export default AuthContext;
