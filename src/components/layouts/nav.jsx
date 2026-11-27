import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import { useAuth } from "../../context/AuthContext";
import styles from "./nav.module.css";

function Nav() {
  const { cantidadTotal } = useCarrito();
  const { usuario, cerrarSesion } = useAuth();

  return (
    <nav className={styles.nav}>
      <div className={styles.navContainer}>
        <div className={styles.mainLinks}>
          <Link to="/" className={styles.link}>
            Inicio
          </Link>
          <Link to="/productos" className={styles.link}>
            Productos
          </Link>
          <Link to="/contacto" className={styles.link}>
            Contacto
          </Link>
          <Link to="/carrito" className={styles.cartLink}>
            🛒 Carrito
            {cantidadTotal > 0 && (
              <span className={styles.badge}>{cantidadTotal}</span>
            )}
          </Link>
        </div>

        <div className={styles.authActions}>
          {usuario ? (
            <>
              {usuario.email === "admin@gmail.com" && (
                <Link to="/admin" className={styles.adminButton}>
                  ⚙️ Admin
                </Link>
              )}
              <button onClick={cerrarSesion} className={styles.logoutButton}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login" className={styles.loginButton}>
              Iniciar sesión
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Nav;
