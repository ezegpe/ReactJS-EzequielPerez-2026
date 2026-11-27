import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import styles from "./Carrito.module.css";

function Carrito() {
  const {
    carrito,
    eliminarDelCarrito,
    incrementarCantidad,
    decrementarCantidad,
    vaciarCarrito,
    precioTotal,
  } = useCarrito();

  const handleFinalizarCompra = () => {
    alert("¡Gracias por tu compra!");
    vaciarCarrito();
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Carrito de Compras</h2>

      {carrito.length === 0 ? (
        <div className={styles.emptyCart}>
          <p>Tu carrito está vacío por el momento.</p>
          <Link to="/productos" className={styles.linkButton}>
            Ver Productos
          </Link>
        </div>
      ) : (
        <div className={styles.cartContent}>
          <div className={styles.itemList}>
            {carrito.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  className={styles.itemImage}
                />
                <div className={styles.itemInfo}>
                  <h3>{item.nombre}</h3>
                  <p>
                    Precio unitario: $
                    {Number(item.precio).toLocaleString("es-AR")}
                  </p>
                </div>
                <div className={styles.quantityControls}>
                  <button
                    onClick={() => decrementarCantidad(item.id)}
                    className={styles.qtyButton}
                  >
                    -
                  </button>
                  <span className={styles.quantity}>{item.cantidad}</span>
                  <button
                    onClick={() => incrementarCantidad(item.id)}
                    className={styles.qtyButton}
                  >
                    +
                  </button>
                </div>
                <p className={styles.subtotal}>
                  $
                  {(Number(item.precio) * item.cantidad).toLocaleString(
                    "es-AR",
                  )}
                </p>
                <button
                  onClick={() => eliminarDelCarrito(item.id)}
                  className={styles.removeButton}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <p className={styles.totalText}>
              Total: ${precioTotal.toLocaleString("es-AR")}
            </p>
            <div className={styles.summaryActions}>
              <button onClick={vaciarCarrito} className={styles.clearButton}>
                Vaciar carrito
              </button>
              <button
                onClick={handleFinalizarCompra}
                className={styles.checkoutButton}
              >
                Finalizar compra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Carrito;
