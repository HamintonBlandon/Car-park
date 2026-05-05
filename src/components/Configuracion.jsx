import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc, collection, getDocs, writeBatch } from 'firebase/firestore';
import { Settings, Save, DollarSign, Warehouse, Trash2, AlertTriangle } from 'lucide-react';
import Swal from 'sweetalert2';

const Configuracion = () => {
  const [loading, setLoading] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [config, setConfig] = useState({
    tarifaMoto: 1000, tarifaCarro: 2000, tarifaCamion: 3000, capacidadTotal: 20, nombreNegocio: "Zona Park"
  });

  useEffect(() => {
    const cargarConfig = async () => {
      const docSnap = await getDoc(doc(db, "config", "ajustes"));
      if (docSnap.exists()) setConfig(docSnap.data());
      setLoading(false);
    };
    cargarConfig();
  }, []);

  const handleLimpiarSistema = async () => {
    const result = await Swal.fire({
      title: "¿Estás totalmente seguro?",
      text: "Esto borrará TODOS los vehículos en planta y TODO el historial de ventas. ¡El recaudo volverá a $0!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, borrar todo",
      cancelButtonText: "Cancelar",
      draggable: true,
      customClass: { popup: 'swal-derecha' }
    });

    if (result.isConfirmed) {
      setGuardando(true);
      try {
        const batch = writeBatch(db);
        const snapVehiculos = await getDocs(collection(db, "vehiculosEnPlanta"));
        snapVehiculos.forEach(d => batch.delete(d.ref));
        const snapHistorial = await getDocs(collection(db, "historial"));
        snapHistorial.forEach(d => batch.delete(d.ref));
        await batch.commit();
        
        Swal.fire({
          title: "¡Sistema Reiniciado!",
          text: "Todos los datos han sido eliminados correctamente.",
          icon: "success",
          draggable: true,
          timer: 4000,
          timerProgressBar: true,
          customClass: { popup: 'swal-derecha' }
        });
      } catch (e) { 
        Swal.fire("Error", e.message, "error", { customClass: { popup: 'swal-derecha' } }); 
      } finally { 
        setGuardando(false); 
      }
    }
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
        await setDoc(doc(db, "config", "ajustes"), config);
        Swal.fire({
          title: "¡Configuración Guardada!",
          text: "Los ajustes del parqueadero se actualizaron con éxito.",
          icon: "success",
          draggable: true,
          timer: 4000,
          timerProgressBar: true,
          showConfirmButton: false,
          customClass: { popup: 'swal-derecha' }
        });
    } catch (e) {
        Swal.fire("Error", "No se pudo guardar la configuración", "error", { customClass: { popup: 'swal-derecha' } });
    } finally {
        setGuardando(false);
    }
  };

  if (loading) return <div className="p-10 text-center font-bold font-sans">Cargando...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 font-sans text-slate-800">
      <div className="flex items-center gap-4">
        <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg"><Settings size={24} /></div>
        <h2 className="text-3xl font-bold">Configuración</h2>
      </div>

      <form onSubmit={handleGuardar} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
          <h3 className="font-bold flex items-center gap-2"><DollarSign size={20} className="text-blue-600"/> Tarifas por Hora</h3>
          <div className="space-y-3">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Moto</label>
              <input type="number" value={config.tarifaMoto} onChange={e => setConfig({...config, tarifaMoto: Number(e.target.value)})} className="w-full p-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold" />
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Carro</label>
              <input type="number" value={config.tarifaCarro} onChange={e => setConfig({...config, tarifaCarro: Number(e.target.value)})} className="w-full p-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold" />
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Camión</label>
              <input type="number" value={config.tarifaCamion} onChange={e => setConfig({...config, tarifaCamion: Number(e.target.value)})} className="w-full p-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold" />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
          <h3 className="font-bold flex items-center gap-2"><Warehouse size={20} className="text-blue-600"/> Datos del Negocio</h3>
          <div className="space-y-3">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Nombre</label>
              <input type="text" value={config.nombreNegocio} onChange={e => setConfig({...config, nombreNegocio: e.target.value})} className="w-full p-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold" />
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Capacidad de Cupos</label>
              <input type="number" value={config.capacidadTotal} onChange={e => setConfig({...config, capacidadTotal: Number(e.target.value)})} className="w-full p-3 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold" />
          </div>
        </div>

        <button disabled={guardando} className="md:col-span-2 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg active:scale-95 disabled:opacity-50">
          {guardando ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
        </button>
      </form>

      <div className="bg-red-50 p-8 rounded-3xl border border-red-100 mt-10 space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-red-600 font-bold uppercase text-xs tracking-widest">
          <AlertTriangle size={16} /> Zona de Peligro
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-red-700 text-sm font-medium italic">Borra permanentemente todos los datos de vehículos y ventas para reiniciar el sistema.</p>
          <button onClick={handleLimpiarSistema} className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-200">
            <Trash2 size={18} /> REINICIAR SISTEMA
          </button>
        </div>
      </div>
    </div>
  );
};

export default Configuracion;