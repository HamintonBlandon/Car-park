// src/components/Historial.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { History, Calendar } from 'lucide-react';

const Historial = () => {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    // Traemos el historial ordenado por la fecha de salida más reciente
    const q = query(collection(db, "historial"), orderBy("fechaSalida", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setRegistros(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-200">
            <History size={24} />
        </div>
        <h2 className="text-3xl font-bold">Historial de Salidas</h2>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Vehículo</th>
              <th className="px-6 py-4">Ingreso</th>
              <th className="px-6 py-4">Salida</th>
              <th className="px-6 py-4 text-right">Total Pagado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {registros.length === 0 ? (
                <tr><td colSpan="4" className="p-10 text-center text-slate-400 font-medium">No hay registros de salidas aún</td></tr>
            ) : (
                registros.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4">
                        <div className="font-bold uppercase">{r.placa}</div>
                        <div className="text-xs text-slate-400">{r.tipo}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                        {r.fechaIngreso?.toDate().toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                        {r.fechaSalida?.toDate().toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                        <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg font-bold text-sm">
                            ${r.totalPagar?.toLocaleString()}
                        </span>
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Historial;