import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import Item from "./item";
import styles from "./itemListContainer.module.css";

function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);

  const productosPorPagina = 6;

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        setError("");
        const productosRef = collection(db, "productos");
        const snapshot = await getDocs(productosRef);
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProductos(lista);
      } catch (err) {
        setError(
          "Error al cargar los productos. Intentá nuevamente más tarde.",
        );
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  const handleBusqueda = (e) => {
    setBusqueda(e.target.value);
    setPaginaActual(1);
  };

  const productosFiltrados = productos.filter((prod) =>
    prod.nombre.toLowerCase().includes(busqueda.toLowerCase()),
  );

  const totalPaginas = Math.ceil(
    productosFiltrados.length / productosPorPagina,
  );
  const indiceUltimo = paginaActual * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosVisibles = productosFiltrados.slice(
    indicePrimero,
    indiceUltimo,
  );

  return (
    <div className={styles.container}>
      <h2>Catálogo de Productos</h2>

      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Buscar productos por nombre..."
          value={busqueda}
          onChange={handleBusqueda}
          className={styles.searchInput}
        />
      </div>

      {cargando ? (
        <p>Cargando productos...</p>
      ) : error ? (
        <p style={{ color: "#e74c3c", fontWeight: "bold" }}>{error}</p>
      ) : productosVisibles.length === 0 ? (
        <p>No se encontraron productos.</p>
      ) : (
        <>
          <div className={styles.cardsGrid}>
            {productosVisibles.map((prod) => (
              <Item key={prod.id} producto={prod} />
            ))}
          </div>

          {totalPaginas > 1 && (
            <div className={styles.pagination}>
              <button
                onClick={() => setPaginaActual((prev) => prev - 1)}
                disabled={paginaActual === 1}
                className={styles.pageButton}
              >
                Anterior
              </button>

              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                (numero) => (
                  <button
                    key={numero}
                    onClick={() => setPaginaActual(numero)}
                    className={`${styles.pageButton} ${
                      paginaActual === numero ? styles.activePage : ""
                    }`}
                  >
                    {numero}
                  </button>
                ),
              )}

              <button
                onClick={() => setPaginaActual((prev) => prev + 1)}
                disabled={paginaActual === totalPaginas}
                className={styles.pageButton}
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ItemListContainer;
