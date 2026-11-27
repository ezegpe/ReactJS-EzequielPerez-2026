# Tech Class - E-commerce React JS

Proyecto final desarrollado con **React + Vite**, **React Router**, **Context API** y **Firebase** (Authentication y Firestore Database) para el curso de React JS (Talento Tech - 2026 2C).

## Funcionalidades principales

- **Catálogo dinámico desde Firestore**: visualización de productos, vista de detalle individual (`/detalle/:id`), búsqueda en tiempo real por nombre y paginación.
- **Carrito de compras global (`CarritoContext`)**: agregar productos, incrementar/decrementar cantidades, eliminar ítems, vaciar carrito, cálculo automático de totales y persistencia en `localStorage`.
- **Autenticación y rutas protegidas (`AuthContext`)**: registro e inicio de sesión con Firebase Authentication, con rutas protegidas para el carrito y el panel de administración.
- **Panel de Administración (CRUD en Firestore)**: creación, edición y eliminación de productos con validaciones y confirmación previa.

## Credenciales de acceso al Dashboard (Admin)

- **Usuario:** `admin@gmail.com`
- **Contraseña:** `admin123`

## Instalación y ejecución local

```bash
npm install
npm run dev
```
