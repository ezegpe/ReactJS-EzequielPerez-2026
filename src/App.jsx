import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarritoProvider } from "./context/CarritoContext";
import { AuthProvider } from "./context/AuthContext";
import Admin from "./components/admin/Admin";
import Layout from "./components/layouts/Layout";
import Inicio from "./components/home/Inicio";
import ItemListContainer from "./components/products/itemListContainer";
import ItemDetailContainer from "./components/details/ItemDetailContainer";
import Contacto from "./components/contact/Contacto";
import Carrito from "./components/cart/Carrito";
import Login from "./components/auth/Login";
import Registro from "./components/auth/Registro";
import RutaProtegida from "./components/auth/RutaProtegida";

function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/productos" element={<ItemListContainer />} />
              <Route path="/detalle/:id" element={<ItemDetailContainer />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />
              <Route
                path="/carrito"
                element={
                  <RutaProtegida>
                    <Carrito />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin"
                element={
                  <RutaProtegida soloAdmin>
                    <Admin />
                  </RutaProtegida>
                }
              />
            </Routes>
          </Layout>
        </BrowserRouter>
      </CarritoProvider>
    </AuthProvider>
  );
}

export default App;
