import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import styles from "./item.module.css";

function Item({ producto }) {
  const { agregarAlCarrito } = useCarrito();

  return (
    <div className={styles.productCard}>
      <img src={producto.imagen} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p>Precio: ${producto.precio}</p>

      <Link to={`/detalle/${producto.id}`} className={styles.detailButton}>
        Ver detalle
      </Link>
      <button
        onClick={() => agregarAlCarrito(producto)}
        className={styles.detailButton}
        style={{ marginTop: "8px", border: "none", cursor: "pointer" }}
      >
        Agregar al carrito
      </button>
    </div>
  );
}

export default Item;
