import React from 'react';
import { X, Printer, Car, Clock } from 'lucide-react';

const ModalTicketEntrada = ({ vehiculo, onClose }) => {
  if (!vehiculo) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[110] p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border border-slate-100 animate-in zoom-in duration-300">
        
        <div className="p-6 bg-blue-600 text-white text-center relative">
          <button onClick={onClose} className="absolute right-4 top-4 text-white/50 hover:text-white print:hidden">
            <X size={20} />
          </button>
          <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Car size={24} />
          </div>
          <h3 className="font-black text-xl tracking-tight">TICKET DE INGRESO</h3>
        </div>

        <div className="p-8 space-y-6">
          <div className="text-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Placa Vehículo</span>
            <h2 className="text-5xl font-black text-slate-800 mt-1">{vehiculo.placa}</h2>
          </div>

          <div className="space-y-3 border-y border-slate-100 py-6">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400 font-bold uppercase">Tipo:</span>
              <span className="font-bold text-slate-700">{vehiculo.tipo}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400 font-bold uppercase text-xs">Fecha:</span>
              <span className="font-bold text-slate-700">{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400 font-bold uppercase text-xs">Hora:</span>
              <span className="font-bold text-slate-700">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 print:hidden">
            <button onClick={onClose} className="py-3 rounded-2xl font-bold border-2 border-slate-100 text-slate-500">CERRAR</button>
            <button onClick={() => window.print()} className="py-3 rounded-2xl font-bold bg-slate-900 text-white flex items-center justify-center gap-2">
              <Printer size={18} /> IMPRIMIR
            </button>
          </div>
        </div>
      </div>
      <style>{`@media print { body * { visibility: hidden; } .animate-in, .animate-in * { visibility: visible; } .animate-in { position: absolute; left: 0; top: 0; width: 100%; } .print\\:hidden { display: none !important; } }`}</style>
    </div>
  );
};

export default ModalTicketEntrada;