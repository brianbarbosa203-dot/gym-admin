import { useState } from 'react';
import { ArrowUpCircle, Wallet, CreditCard, Banknote, Calendar, Plus, Trash2, ArrowDownCircle } from 'lucide-react';

export default function Caja({ alumnos, gastos, agregarGasto, eliminarGasto }) {
  const [fechaConsulta, setFechaConsulta] = useState(new Date().toISOString().split('T')[0]);
  const [nuevoGasto, setNuevoGasto] = useState({ concepto: '', monto: '' });

  // --- LÓGICA DE FILTRADO ---
  
  // 1. Ingresos del día seleccionado
  const ingresosDia = alumnos.filter(a => a.fechaInscripcion === fechaConsulta);
  const totalEfectivoDia = ingresosDia
    .filter(a => a.metodo === "Efectivo")
    .reduce((acc, curr) => acc + (Number(curr.monto) || 0), 0);
  const totalTransferenciaDia = ingresosDia
    .filter(a => a.metodo === "Transferencia")
    .reduce((acc, curr) => acc + (Number(curr.monto) || 0), 0);
  const totalIngresosDia = totalEfectivoDia + totalTransferenciaDia;

  // 2. Gastos del día seleccionado
  const gastosDia = gastos.filter(g => g.fecha === fechaConsulta);
  const totalGastosDia = gastosDia.reduce((acc, curr) => acc + (Number(curr.monto) || 0), 0);

  // 3. CAJA REAL (Lo que hay hoy)
  const cajaRealHoy = totalIngresosDia - totalGastosDia;

  // 4. ACUMULADO MENSUAL (Basado en el mes de la fecha seleccionada)
  const mesConsulta = fechaConsulta.slice(0, 7); // "YYYY-MM"
  const totalIngresosMes = alumnos
    .filter(a => a.fechaInscripcion.startsWith(mesConsulta))
    .reduce((acc, curr) => acc + (Number(curr.monto) || 0), 0);
  const totalGastosMes = gastos
    .filter(g => g.fecha.startsWith(mesConsulta))
    .reduce((acc, curr) => acc + (Number(curr.monto) || 0), 0);
  const balanceMensual = totalIngresosMes - totalGastosMes;

  const handleGasto = (e) => {
    e.preventDefault();
    if (!nuevoGasto.concepto || !nuevoGasto.monto) return;
    agregarGasto({ ...nuevoGasto, fecha: fechaConsulta });
    setNuevoGasto({ concepto: '', monto: '' });
  };

  return (
    <div className="space-y-8">
      {/* Selector de Fecha y Resumen Mensual */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-zinc-800/30 p-4 rounded-xl border border-zinc-800">
        <div className="flex items-center gap-3">
          <Calendar className="text-orange-500" size={24} />
          <input 
            type="date" 
            value={fechaConsulta}
            onChange={(e) => setFechaConsulta(e.target.value)}
            className="bg-transparent text-white outline-none font-bold cursor-pointer"
          />
        </div>
        <div className="text-right">
          <p className="text-zinc-500 text-[10px] uppercase font-black">Balance Neto del Mes</p>
          <p className="text-2xl font-black text-white">${balanceMensual.toLocaleString()}</p>
        </div>
      </div>

      {/* Tarjetas de Resumen del Día */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-700 shadow-xl">
          <div className="flex items-center gap-4">
            <Banknote className="text-green-500" size={32} />
            <div>
              <p className="text-zinc-400 text-sm font-medium">Ingresos Brutos</p>
              <h3 className="text-2xl font-bold text-white">${totalIngresosDia.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-700 shadow-xl">
          <div className="flex items-center gap-4">
            <ArrowDownCircle className="text-red-500" size={32} />
            <div>
              <p className="text-zinc-400 text-sm font-medium">Gastos del Día</p>
              <h3 className="text-2xl font-bold text-red-500">-${totalGastosDia.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-4 text-black">
            <Wallet size={32} className="text-zinc-800" />
            <div>
              <p className="text-zinc-500 text-sm font-bold uppercase">Caja Real (Hoy)</p>
              <h3 className="text-3xl font-black">${cajaRealHoy.toLocaleString()}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulario de Gastos */}
        <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <Plus size={18} className="text-red-500" /> Registrar Salida de Dinero
          </h3>
          <form onSubmit={handleGasto} className="space-y-4">
            <input 
              type="text" 
              placeholder="¿En qué se gastó? (ej: Limpieza)"
              className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-lg text-white focus:border-red-500 outline-none transition-colors"
              value={nuevoGasto.concepto}
              onChange={(e) => setNuevoGasto({ ...nuevoGasto, concepto: e.target.value })}
            />
            <input 
              type="number" 
              placeholder="Monto $"
              className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-lg text-white focus:border-red-500 outline-none transition-colors"
              value={nuevoGasto.monto}
              onChange={(e) => setNuevoGasto({ ...nuevoGasto, monto: e.target.value })}
            />
            <button className="w-full bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white font-bold py-3 rounded-lg border border-red-600/50 transition-all">
              Descontar de Caja
            </button>
          </form>
        </div>

        {/* Tabla de Movimientos Mixtos */}
        <div className="bg-zinc-900/80 rounded-xl border border-zinc-800 overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-zinc-800 bg-zinc-800/50">
            <h3 className="font-bold flex items-center gap-2 text-white text-sm uppercase">
              Movimientos del {fechaConsulta}
            </h3>
          </div>
          <div className="overflow-y-auto max-h-75">
            <table className="w-full text-left">
              <tbody className="divide-y divide-zinc-800">
                {/* INGRESOS */}
                {ingresosDia.map((m) => (
                  <tr key={m.id} className="text-sm hover:bg-zinc-800/40 transition-colors">
                    <td className="p-4 font-medium text-zinc-200">{m.nombre}</td>
                    <td className="p-4 text-xs text-zinc-500 italic">Ingreso ({m.metodo})</td>
                    <td className="p-4 text-right font-bold text-green-500">+${Number(m.monto).toLocaleString()}</td>
                  </tr>
                ))}
                {/* GASTOS */}
                {gastosDia.map((g) => (
                  <tr key={g.id} className="text-sm bg-red-500/5 hover:bg-red-500/10 transition-colors">
                    <td className="p-4 font-bold text-red-400">{g.concepto}</td>
                    <td className="p-4 text-xs text-zinc-500 italic text-center">
                      <button onClick={() => eliminarGasto(g.id)} className="hover:text-red-500 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </td>
                    <td className="p-4 text-right font-bold text-red-500">-${Number(g.monto).toLocaleString()}</td>
                  </tr>
                ))}
                {ingresosDia.length === 0 && gastosDia.length === 0 && (
                  <tr>
                    <td colSpan="3" className="p-10 text-center text-zinc-500 italic text-sm">
                      No hay movimientos en esta fecha.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}