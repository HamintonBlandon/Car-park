// src/App.jsx
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Vehiculos from './components/Vehiculos';
import Historial from './components/Historial';
import Configuracion from './components/Configuracion'; // <--- Nuevo componente importado
import Login from './components/Login';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
// import { ModalTicketEntrada } from './components/ModalTicketEntrada';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lógica de estado de autenticación
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Pantalla de carga mientras verifica si el usuario está logueado
  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-50 font-sans">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium">Cargando Sistema...</p>
      </div>
    );
  }

  // Si no hay usuario autenticado, muestra la pantalla de Login
  if (!user) return <Login />;

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* Barra lateral de navegación */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Contenedor principal de contenido dinámico */}
      <main className="flex-1 ml-64 p-8">
        
        {/* Renderizado condicional basado en la pestaña activa */}
        {activeTab === 'dashboard' && <Dashboard />}
        
        {/* {activeTab === 'modalTicketEntrada' && <ModalTicketEntrada />} */}
        
        {activeTab === 'vehiculos' && <Vehiculos />}

        {activeTab === 'historial' && <Historial />}

        {activeTab === 'config' && <Configuracion />}

      </main>
    </div>
  );
}

export default App;