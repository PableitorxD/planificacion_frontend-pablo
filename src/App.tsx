
import AppRouter from "./routes/AppRouter";
import "./styles/global.css";

// Quitamos toda la lógica de MainLayout de aquí.

export default function App() {
  return <AppRouter />; // <--- Ahora App renderiza el componente de rutas
}
