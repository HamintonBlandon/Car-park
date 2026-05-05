import React, { useState, useEffect } from 'react';
import { db } from '../firebase'; 
import { collection, onSnapshot, query, doc, getDoc } from 'firebase/firestore';
import { Plus, Car, DollarSign, Warehouse, Eye, EyeOff } from 'lucide-react';
import ModalRegistro from './ModalRegistro';
import ModalSalida from './ModalSalida';
import ModalTicketEntrada from './ModalTicketEntrada';

const Dashboard = () => {
  const [vehiculos, setVehiculos] = useState([]);
  const [recaudoHoy, setRecaudoHoy] = useState(0);
  const [capacidadTotal, setCapacidadTotal] = useState(20);
  const [nombreNegocio, setNombreNegocio] = useState("Zona Park");
  const [verGanancias, setVerGanancias] = useState(false); // <--- Privacidad
  
  const [modalRegistroAbierto, setModalRegistroAbierto] = useState(false);
  const [vehiculoParaSalida, setVehiculoParaSalida] = useState(null);
  const [vehiculoRecienRegistrado, setVehiculoRecienRegistrado] = useState(null);

  useEffect(() => {
    const qVehiculos = query(collection(db, "vehiculosEnPlanta"));
    const unsubVehiculos = onSnapshot(qVehiculos, (snapshot) => {
      setVehiculos(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qHistorial = query(collection(db, "historial"));
    const unsubHistorial = onSnapshot(qHistorial, (snapshot) => {
      let total = 0;
      snapshot.docs.forEach(doc => total += (doc.data().totalPagar || 0));
      setRecaudoHoy(total);
    });

    const obtenerAjustes = async () => {
      const docSnap = await getDoc(doc(db, "config", "ajustes"));
      if (docSnap.exists()) {
        setCapacidadTotal(docSnap.data().capacidadTotal || 20);
        setNombreNegocio(docSnap.data().nombreNegocio || "Zona Park");
      }
    };

    obtenerAjustes();
    return () => { unsubVehiculos(); unsubHistorial(); };
  }, []);

  const finalizarRegistro = (datosVehiculo) => {
    setModalRegistroAbierto(false);
    setVehiculoRecienRegistrado(datosVehiculo); // Esto abre el Recibo de Entrada
  };

  return (
    <div className="animate-in fade-in duration-700 font-sans">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Panel de Control</h2>
          <p className="text-slate-500 text-sm font-medium">{nombreNegocio}</p>
        </div>
        <button onClick={() => setModalRegistroAbierto(true)} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-blue-700 transition-all active:scale-95">
          <Plus size={20} strokeWidth={3} /> REGISTRAR ENTRADA
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard label="En Planta" value={vehiculos.length} icon={<Car className="text-blue-600" />} />
        <StatCard label="Cupos Libres" value={Math.max(0, capacidadTotal - vehiculos.length)} icon={<Warehouse className="text-emerald-500" />} color="text-emerald-500" />
        
        {/* TARJETA DE RECAUDO CON PRIVACIDAD */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="text-left">
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Recaudo Total</p>
            <h4 className="font-black text-2xl text-blue-600">
              {verGanancias ? `$${recaudoHoy.toLocaleString()}` : "$ ••••••"}
            </h4>
          </div>
          <button onClick={() => setVerGanancias(!verGanancias)} className="bg-slate-50 p-4 rounded-2xl text-slate-400 hover:text-blue-600 transition-colors">
            {verGanancias ? <EyeOff size={24} /> : <Eye size={24} />}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-xs uppercase font-black tracking-widest">
            <tr>
              <th className="px-8 py-6">Placa</th>
              <th className="px-8 py-6">Tipo</th>
              <th className="px-8 py-6 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vehiculos.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5 font-black text-xl uppercase text-slate-700">{v.placa}</td>
                <td className="px-8 py-5 text-slate-500 font-bold uppercase text-xs">{v.tipo}</td>
                <td className="px-8 py-5 text-right">
                  <button onClick={() => setVehiculoParaSalida(v)} className="text-red-500 font-bold bg-red-50 px-6 py-2.5 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                    Marcar Salida
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModalRegistro isOpen={modalRegistroAbierto} onClose={() => setModalRegistroAbierto(false)} onExito={finalizarRegistro} />
      <ModalTicketEntrada vehiculo={vehiculoRecienRegistrado} onClose={() => setVehiculoRecienRegistrado(null)} nombreNegocio={nombreNegocio} />
      <ModalSalida vehiculo={vehiculoParaSalida} onClose={() => setVehiculoParaSalida(null)} nombreNegocio={nombreNegocio} />
    </div>
  );
};

const StatCard = ({ label, value, icon, color = "text-slate-800" }) => (
  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
    <div className="text-left">
      <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{label}</p>
      <h4 className={`font-black text-4xl ${color}`}>{value}</h4>
    </div>
    <div className="bg-slate-50 p-4 rounded-2xl">{icon}</div>
  </div>
);

export default Dashboard;