import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario } = useAuth();

  if (!usuario) {
    return <Navigate to="/login" />;
  }

  if (soloAdmin && usuario.email !== "admin@gmail.com") {
    return <Navigate to="/productos" />;
  }

  return children;
}

export default RutaProtegida;
