import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import Swal from 'sweetalert2';

const ModalRegistro = ({ isOpen, onClose, onExito }) => {
  const [placa, setPlaca] = useState('');
  const [tipo, setTipo] = useState('Moto');
  const [cargando, setCargando] = useState(false);

  if (!isOpen) return null;

  const handleGuardar = async (e) => {
    e.preventDefault();
    
    if (!placa) {
      return Swal.fire({
        title: "Campo vacío",
        text: "Por favor, escribe la placa del vehículo",
        icon: "warning",
        draggable: true,
        customClass: { popup: 'swal-derecha' }
      });
    }

    setCargando(true);

    const datosParaTicket = {
      placa: placa.toUpperCase().trim(),
      tipo: tipo,
      horaIngreso: new Date() 
    };

    try {
      await addDoc(collection(db, "vehiculosEnPlanta"), {
        placa: datosParaTicket.placa,
        tipo: datosParaTicket.tipo,
        horaIngreso: serverTimestamp()
      });
      
      setPlaca('');
      
      Swal.fire({
        title: "¡Ingreso Registrado!",
        text: `Vehículo ${datosParaTicket.placa} registrado con éxito.`,
        icon: "success",
        draggable: true,
        timer: 4000, // Duración aumentada
        timerProgressBar: true, // Barra de progreso
        showConfirmButton: false,
        customClass: { popup: 'swal-derecha' } // Posición a la derecha
      });

      if (onExito) onExito(datosParaTicket); 
      
    } catch (error) {
      console.error("Error al registrar:", error);
      Swal.fire({
        title: "Error al guardar",
        text: error.message,
        icon: "error",
        draggable: true,
        customClass: { popup: 'swal-derecha' }
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200 text-slate-800">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-xl font-bold text-slate-700">Registrar Entrada</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
        </div>
        <form onSubmit={handleGuardar} className="p-8 space-y-8">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Placa</label>
            <input 
              autoFocus
              type="text" 
              value={placa}
              onChange={(e) => setPlaca(e.target.value)}
              placeholder="ABC-123"
              className="w-full px-6 py-5 bg-slate-100 rounded-2xl text-3xl text-center font-black uppercase outline-none focus:ring-4 focus:ring-blue-500/20 border-2 border-transparent focus:border-blue-500 transition-all"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {['Moto', 'Carro', 'Camion'].map(t => (
              <button 
                key={t} type="button" onClick={() => setTipo(t)}
                className={`p-4 rounded-2xl border-2 font-bold transition-all ${tipo === t ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 text-slate-400'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <button 
            type="submit" disabled={cargando}
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            {cargando ? <Loader2 className="animate-spin" size={20} /> : 'Confirmar Ingreso'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModalRegistro;