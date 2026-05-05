import React, { useState, useEffect } from 'react';
import { X, Receipt, Clock, CreditCard } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, deleteDoc, doc, serverTimestamp, getDoc } from 'firebase/firestore';
import Swal from 'sweetalert2';

const ModalSalida = ({ vehiculo, onClose }) => {
  const [tarifas, setTarifas] = useState(null);

  useEffect(() => {
    const obtenerTarifas = async () => {
      const docRef = doc(db, "config", "ajustes");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setTarifas(docSnap.data());
      } else {
        setTarifas({ tarifaMoto: 1000, tarifaCarro: 2000, tarifaCamion: 3000 });
      }
    };
    if (vehiculo) obtenerTarifas();
  }, [vehiculo]);

  if (!vehiculo || !tarifas) return null;

  const ahora = new Date();
  const ingreso = vehiculo.horaIngreso?.toDate() || ahora;
  const diferenciaMs = ahora - ingreso;
  const minutos = Math.ceil(diferenciaMs / 60000);
  const horas = Math.ceil(minutos / 60);

  const precioHora = 
    vehiculo.tipo === "Moto" ? tarifas.tarifaMoto :
    vehiculo.tipo === "Carro" ? tarifas.tarifaCarro :
    vehiculo.tipo === "Camion" ? tarifas.tarifaCamion : 1000;

  const total = horas * precioHora;

  const procesarPago = async () => {
    try {
      await addDoc(collection(db, "historial"), { 
        placa: vehiculo.placa,
        tipo: vehiculo.tipo,
        fechaIngreso: vehiculo.horaIngreso,
        fechaSalida: serverTimestamp(),
        totalPagar: total
      });

      await deleteDoc(doc(db, "vehiculosEnPlanta", vehiculo.id)); 
      
      Swal.fire({
        title: "¡Pago Exitoso!",
        text: `Salida de ${vehiculo.placa} procesada correctamente.`,
        icon: "success",
        draggable: true,
        timer: 4000, // 4 segundos
        timerProgressBar: true,
        showConfirmButton: false,
        customClass: { popup: 'swal-derecha' }
      });

      onClose();
    } catch (e) { 
      console.error("Error al procesar salida:", e); 
      Swal.fire({
        title: "Error",
        text: "No se pudo procesar el pago.",
        icon: "error",
        draggable: true,
        customClass: { popup: 'swal-derecha' }
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100">
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center text-slate-800">
          <div className="flex items-center gap-2">
            <Receipt size={20} className="text-blue-600" />
            <h3 className="font-bold text-lg">Recibo de Salida</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest">Placa</span>
            <h2 className="text-5xl font-black text-slate-800 mt-2">{vehiculo.placa}</h2>
          </div>

          <div className="space-y-4 bg-slate-50 p-6 rounded-2xl mb-8">
            <div className="flex justify-between items-center text-slate-600 font-medium">
              <span className="flex items-center gap-2"><Clock size={16}/> Tiempo</span>
              <span className="font-bold text-slate-700">{horas} Hora(s) <small className="text-slate-400">({minutos} min)</small></span>
            </div>
            <div className="flex justify-between items-center text-slate-600 font-medium">
              <span className="flex items-center gap-2"><CreditCard size={16}/> Tarifa Aplicada</span>
              <span className="font-bold text-slate-700">${precioHora.toLocaleString()} /h</span>
            </div>
            <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-slate-800">TOTAL A PAGAR</span>
              <span className="text-2xl font-black text-blue-600">${total.toLocaleString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => window.print()} className="py-4 rounded-2xl font-bold border-2 border-slate-100 text-slate-600 hover:bg-slate-50 transition">
              IMPRIMIR
            </button>
            <button onClick={procesarPago} className="py-4 rounded-2xl font-bold bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition active:scale-95">
              CONFIRMAR PAGO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalSalida;