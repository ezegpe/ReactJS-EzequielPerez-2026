import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../firebase/config";
import styles from "./Admin.module.css";

function Admin() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const cargarProductos = async () => {
    try {
      setCargando(true);
      const snapshot = await getDocs(collection(db, "productos"));
      const lista = snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));
      setProductos(lista);
    } catch (err) {
      setError("Error al cargar los productos desde Firestore.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setImagen("");
    setDescripcion("");
    setEditandoId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMensaje("");

    if (!nombre.trim()) {
      setError("El nombre del producto es obligatorio.");
      return;
    }

    const precioNumerico = Number(precio);
    if (!precio || isNaN(precioNumerico) || precioNumerico <= 0) {
      setError("El precio debe ser un número mayor a 0.");
      return;
    }

    if (descripcion.trim().length < 10) {
      setError("La descripción debe tener al menos 10 caracteres.");
      return;
    }

    const datosProducto = {
      nombre: nombre.trim(),
      precio: precioNumerico,
      imagen: imagen.trim() || "https://via.placeholder.com/300",
      descripcion: descripcion.trim(),
    };

    try {
      if (editandoId) {
        await updateDoc(doc(db, "productos", editandoId), datosProducto);
        setMensaje("Producto actualizado correctamente.");
      } else {
        await addDoc(collection(db, "productos"), datosProducto);
        setMensaje("Producto agregado correctamente.");
      }
      limpiarFormulario();
      cargarProductos();
    } catch (err) {
      setError("Hubo un error al guardar el producto.");
    }
  };

  const handleEditar = (prod) => {
    setEditandoId(prod.id);
    setNombre(prod.nombre);
    setPrecio(prod.precio);
    setImagen(prod.imagen);
    setDescripcion(prod.descripcion);
    setError("");
    setMensaje("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que querés eliminar este producto?",
    );
    if (!confirmar) return;

    try {
      await deleteDoc(doc(db, "productos", id));
      setMensaje("Producto eliminado.");
      if (editandoId === id) limpiarFormulario();
      cargarProductos();
    } catch (err) {
      setError("No se pudo eliminar el producto.");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Panel de Administración</h2>

      <div className={styles.formCard}>
        <h3 className={styles.subtitle}>
          {editandoId ? "Editar Producto" : "Agregar Nuevo Producto"}
        </h3>
        {error && <p className={styles.error}>{error}</p>}
        {mensaje && <p className={styles.success}>{mensaje}</p>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Precio</label>
            <input
              type="number"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>URL de Imagen</label>
            <input
              type="text"
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Descripción</label>
            <textarea
              rows="3"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>

          <div className={styles.formActions}>
            <button type="submit" className={styles.submitButton}>
              {editandoId ? "Guardar Cambios" : "Crear Producto"}
            </button>
            {editandoId && (
              <button
                type="button"
                onClick={limpiarFormulario}
                className={styles.cancelButton}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <h3 className={styles.subtitle}>
        Productos Cargados ({productos.length})
      </h3>
      {cargando ? (
        <p>Cargando productos...</p>
      ) : (
        <div className={styles.productList}>
          {productos.map((prod) => (
            <div key={prod.id} className={styles.productItem}>
              <div className={styles.productInfo}>
                <img
                  src={prod.imagen}
                  alt={prod.nombre}
                  className={styles.productImage}
                />
                <div>
                  <h4>{prod.nombre}</h4>
                  <p>${Number(prod.precio).toLocaleString("es-AR")}</p>
                </div>
              </div>
              <div className={styles.itemActions}>
                <button
                  onClick={() => handleEditar(prod)}
                  className={styles.editButton}
                >
                  Editar
                </button>
                <button
                  onClick={() => handleEliminar(prod.id)}
                  className={styles.deleteButton}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Admin;
