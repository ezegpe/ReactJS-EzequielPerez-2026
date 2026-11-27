import { useCarrito } from "../../context/CarritoContext";
import styles from "./itemDetails.module.css";

function ItemDetail({ producto }) {
  const { agregarAlCarrito } = useCarrito();

  if (!producto)
    return <p style={{ textAlign: "center" }}>Cargando detalle...</p>;

  return (
    <div className={styles.detailCard}>
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className={styles.detailImage}
      />
      <h2>{producto.nombre}</h2>
      <p>
        <strong>Precio:</strong> ${producto.precio}
      </p>
      <p>
        <strong>Descripción:</strong> {producto.descripcion}
      </p>
      <button
        onClick={() => agregarAlCarrito(producto)}
        style={{
          marginTop: "12px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemDetail;
