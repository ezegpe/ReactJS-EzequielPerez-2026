import { createContext, useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase/config";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCargando(false);
    });
    return () => unsubscribe();
  }, []);

  const registrar = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const iniciarSesion = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const cerrarSesion = () => {
    return signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        registrar,
        iniciarSesion,
        cerrarSesion,
      }}
    >
      {!cargando && children}
    </AuthContext.Provider>
  );
}
