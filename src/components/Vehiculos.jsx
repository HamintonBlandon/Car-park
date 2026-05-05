// src/components/Vehiculos.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { Search, Car } from 'lucide-react';
import ModalSalida from './ModalSalida';

const Vehiculos = () => {
  const [vehiculos, setVehiculos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [vehiculoParaSalida, setVehiculoParaSalida] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "vehiculosEnPlanta"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setVehiculos(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // Filtrar por placa según lo que escriba el usuario
  const vehiculosFiltrados = vehiculos.filter(v => 
    v.placa.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Vehículos en Planta</h2>
        
        {/* BUSCADOR */}
        <div className="relative w-72">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por placa..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Placa</th>
              <th className="px-6 py-4">Tipo</th>
              <th className="px-6 py-4">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vehiculosFiltrados.length === 0 ? (
                <tr><td colSpan="3" className="p-10 text-center text-slate-400">No se encontraron vehículos</td></tr>
            ) : (
                vehiculosFiltrados.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 font-bold uppercase flex items-center gap-3">
                        <div className="bg-slate-100 p-2 rounded-lg text-slate-600"><Car size={16}/></div>
                        {v.placa}
                    </td>
                    <td className="px-6 py-4 text-slate-500">{v.tipo}</td>
                    <td className="px-6 py-4">
                        <button 
                            onClick={() => setVehiculoParaSalida(v)} 
                            className="text-red-500 font-bold bg-red-50 px-4 py-2 rounded-xl hover:bg-red-500 hover:text-white transition"
                        >
                            Marcar Salida
                        </button>
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>

      <ModalSalida vehiculo={vehiculoParaSalida} onClose={() => setVehiculoParaSalida(null)} />
    </div>
  );
};

export default Vehiculos;