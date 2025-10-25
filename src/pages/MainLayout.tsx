//import React from "react";
// DEBEMOS CAMBIAR ESTAS IMPORTACIONES:
// import { Routes, Route, Navigate } from "react-router-dom"; 
import { Outlet } from "react-router-dom"; // <-- AÑADIMOS OUTLET

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Sidebar } from "../components/layout/Sidebar";

interface MainLayoutProps {
  user: any;
  onLogout: () => void;
}

function MainLayout({ user, onLogout }: MainLayoutProps) {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <Sidebar onLogout={onLogout} user={user} />

      {/* Contenido principal */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header />

        <main
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "1.5rem",
            background: "#f9f9f9",
          }}
        >
          {/* ¡CAMBIO CRUCIAL! Aquí es donde React Router renderiza las rutas anidadas. */}
          <Outlet /> 
          
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;