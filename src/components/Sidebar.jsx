import React from 'react';
import { LayoutDashboard, Car, History, Settings, LogOut } from 'lucide-react';
import { auth } from '../firebase'; // Importamos la configuración de Firebase
import { signOut } from 'firebase/auth'; // Importamos la función de cerrar sesión
import Swal from 'sweetalert2'; // Importamos SweetAlert2

const Sidebar = ({ activeTab, setActiveTab }) => {

  const handleLogout = async () => {
    // Usamos SweetAlert2 para una confirmación elegante y movible
    const result = await Swal.fire({
      title: '¿Cerrar sesión?',
      text: "Tendrás que ingresar tus credenciales de nuevo.",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#2563eb',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar',
      draggable: true // Propiedad que pediste para mover la alerta
    });

    if (result.isConfirmed) {
      try {
        await signOut(auth); // Ejecuta el cierre de sesión en Firebase
        // El cambio de pantalla a Login ocurrirá automáticamente por el onAuthStateChanged en App.jsx
      } catch (error) {
        Swal.fire({
          title: "Error",
          text: "No se pudo cerrar la sesión correctamente.",
          icon: "error",
          draggable: true
        });
      }
    }
  };

  return (
    <div className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6">
        <h1 className="text-white text-2xl font-bold flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">P</div>
          Zona <span className="text-blue-500">Park</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          active={activeTab === 'dashboard'} 
          onClick={() => setActiveTab('dashboard')} 
        />
        <NavItem 
          icon={<Car size={20} />} 
          label="Vehículos" 
          active={activeTab === 'vehiculos'} 
          onClick={() => setActiveTab('vehiculos')} 
        />
        <NavItem 
          icon={<History size={20} />} 
          label="Historial" 
          active={activeTab === 'historial'} 
          onClick={() => setActiveTab('historial')} 
        />
        <NavItem 
          icon={<Settings size={20} />} 
          label="Configuración" 
          active={activeTab === 'config'} 
          onClick={() => setActiveTab('config')} 
        />
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={handleLogout} // <--- AQUÍ SE ACTIVA LA FUNCIÓN
          className="flex items-center gap-3 px-4 py-3 w-full hover:bg-red-500/10 hover:text-red-500 rounded-xl transition text-slate-400 group"
        >
          <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
          <span className="font-bold">Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
    active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 hover:text-white'
  }`}>
    {icon}
    <span className="font-medium">{label}</span>
  </div>
);

export default Sidebar;