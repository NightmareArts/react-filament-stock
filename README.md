# 🧵 React Filament Stock

**Aplicación web SPA para la gestión de stock de filamentos de impresión 3D**, desarrollada con **React**, **Firebase Firestore**, **React-Bootstrap** y **React Hook Form**.  
Permite realizar operaciones **CRUD** completas: crear, listar, editar y eliminar filamentos, con filtrado por tipo de material, búsqueda por nombre/marca y scroll infinito para cargar datos.

---

## 🚀 Características principales

- 🌐 **SPA** con ruteo dinámico (`react-router-dom`)
- 🧾 **CRUD completo** sobre Firebase Firestore
- 🧩 **Formulario con validaciones** (`react-hook-form`)
- 🎛️ **Filtros y ordenamiento** por tipo y peso restante
- ♾️ **Scroll infinito real** (sin paginador)
- 🌗 **Modo claro / oscuro** con persistencia local
- ⚙️ **Toasts y modales** de confirmación y feedback
- 📱 **Diseño responsivo** (Bootstrap + CSS personalizado)

---

## 🧰 Tecnologías utilizadas

| Herramienta | Uso principal |
|--------------|---------------|
| React 18 | Framework base |
| Firebase Firestore | Base de datos NoSQL |
| React Router DOM | Navegación y rutas |
| React Hook Form | Formularios con validación |
| React Bootstrap | Componentes y layout |
| Bootstrap | Estilos base |
| CSS propio | Personalización visual |

---

## 🧩 Estructura del proyecto

src/
api/
firestore.js
components/
NavbarApp.jsx
FooterApp.jsx
ItemCard.jsx
DeleteModal.jsx
SaveModal.jsx
ToastStack.jsx
ThemeToggle.jsx
FiltersBar.jsx
hooks/
useInfiniteScroll.js
pages/
ListPage.jsx
DetailPage.jsx
CreatePage.jsx
EditPage.jsx
NotFound.jsx
App.jsx
router.jsx
styles.css

---

## 📦 Instalación local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/<tu-usuario>/react-filament-stock.git
   cd react-filament-stock

2. Instalar dependencias:

npm install

3. Crear archivo .env con tus credenciales Firebase:

REACT_APP_FIREBASE_API_KEY=...
REACT_APP_FIREBASE_AUTH_DOMAIN=...
REACT_APP_FIREBASE_PROJECT_ID=...
REACT_APP_FIREBASE_STORAGE_BUCKET=...
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
REACT_APP_FIREBASE_APP_ID=...


4. Ejecutar en desarrollo:

npm start


Abre http://localhost:3000

☁️ Deploy

La aplicación está desplegada en Vercel y conectada a GitHub.
Accedé al proyecto en producción desde:

👉 https://react-filament-stock.vercel.app

👨‍💻 Autor

Desarrollado por Emiliano Daniel Guerrero
Universidad Siglo 21 — Proyecto Final React SPA
📅 Octubre 2025