import React from 'react';
import ReactDOM from 'react-dom/client'; // Importante: usar /client
import './index.css'; // Si tienes un archivo CSS para index
import App from './App'; // Importa tu componente principal

// 1. Obtener el elemento HTML donde se renderizará la aplicación
const rootElement = document.getElementById('root');

// 2. Crear la raíz de React y renderizar el componente App
// Si rootElement existe, se crea la raíz.
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

// Nota: Las líneas de 'reportWebVitals' deben estar eliminadas o comentadas.
// (Ejemplo: // reportWebVitals(); )