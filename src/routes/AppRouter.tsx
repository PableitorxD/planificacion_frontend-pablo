import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../pages/MainLayout";

// Páginas existentes
import Home from "../pages/Home";
import EntidadPage from "../modules/core/pages/EntidadEjemplo";
// 🚀 IMPORTACIÓN NUEVA: Importacion de componente CargoPage
import CargoPage from "../modules/cargo/pages/CargoPage"; // Página de cargo

export default function AppRouter() {
  const user = { nombre: "Administrador" };
  const handleLogout = () => console.log("Sesión cerrada");

  return (
      <Routes>
        {/* RUTA PADRE: Envuelve todas las páginas con el MainLayout */}
        <Route element={<MainLayout user={user} onLogout={handleLogout} />}>
        {/* RUTAS HIJAS: Serán renderizadas por el <Outlet /> en MainLayout */}
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/entidad-ejemplo" element={<EntidadPage />} />
          {/* 🚀 RUTA NUEVA: Ruta para el CRUD de Cargo */}
          <Route path="/cargos" element={<CargoPage />} />  {/* ¡Tu Ruta de cargo! */}
          {/* Puedes añadir una ruta para 404 fuera del MainLayout si quieres, o aquí: */}
          <Route path="*" element={<h1>404 - No Encontrado</h1>} />
        </Route>
      </Routes>
  );
}
