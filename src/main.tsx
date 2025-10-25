// src/main.tsx

import React from "react";
// 1. 🚨 NECESARIO: Importa ReactDOM v18 para la función createRoot
import ReactDOM from "react-dom/client"; 
// 2. 🚨 NECESARIO: Importa BrowserRouter para el enrutamiento
import { BrowserRouter } from "react-router-dom"; 
// 3. 🚨 NECESARIO: Importa ApolloProvider
import { ApolloProvider } from "@apollo/client"; 
// 4. Importa tu cliente de Apollo
import { apolloClient } from "./api/apolloClient"; 
// 5. 🚨 NECESARIO: Importa el componente App
import App from "./App"; 
import "./index.css"; 

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ApolloProvider client={apolloClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ApolloProvider>
  </React.StrictMode>
);

