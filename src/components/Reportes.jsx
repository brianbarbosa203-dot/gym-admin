import { BarChart, TrendingUp, Users, Calendar, ArrowUpRight, ArrowDownRight, Info, Clock } from 'lucide-react';

export default function Reportes({ historial, realizarCierre }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER DE LA SECCIÓN */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Historial de Cierres</h2>
          <p className="text-zinc-500 text-sm">Resumen contable y de asistencia por jornada</p>
        </div>
        <button 
          onClick={realizarCierre}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-orange-900/20 active:scale-95"
        >
          <Calendar size={18} />
          Cerrar Jornada de Hoy
        </button>
      </div>

      {/* NOTA ACLARATORIA */}
      <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-2xl flex gap-3 items-start">
        <Info className="text-orange-500 shrink-0" size={20} />
        <p className="text-xs text-orange-200/80 leading-relaxed">
          <strong>Tip de gestión:</strong> El cierre captura los alumnos que pagaron hoy en la pestaña de Caja y el total de personas que marcaron entrada en Asistencia. Asegurate de registrar todo antes de cerrar.
        </p>
      </div>

      {/* LISTADO DE CIERRES HISTÓRICOS */}
      <div className="space-y-4">
        {historial.length > 0 ? (
          historial.map((cierre) => (
            <div 
              key={cierre.id} 
              className="bg-zinc-900/80 border border-zinc-800 p-5 rounded-3xl flex flex-wrap lg:flex-nowrap justify-between items-center gap-6 hover:border-zinc-700 transition-colors"
            >
              {/* Fecha */}
              <div className="flex items-center gap-4 min-w-[140px]">
                <div className="p-3 bg-zinc-800 rounded-2xl text-orange-500">
                  <BarChart size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Fecha</p>
                  <p className="text-white font-bold">{cierre.fecha}</p>
                </div>
              </div>

              {/* Métricas principales (Ahora con 4 columnas para incluir Hora Pico) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 flex-1">
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1 tracking-tighter">Ingresos</p>
                  <p className="text-green-500 font-bold flex items-center gap-1 text-sm md:text-base">
                    <ArrowUpRight size={14} /> ${cierre.ingresos.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1 tracking-tighter">Gastos</p>
                  <p className="text-red-500 font-bold flex items-center gap-1 text-sm md:text-base">
                    <ArrowDownRight size={14} /> ${cierre.gastos.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1 tracking-tighter">Asistencias</p>
                  <p className="text-blue-400 font-bold flex items-center gap-1 text-sm md:text-base">
                    <Users size={14} /> {cierre.asistencias}
                  </p>
                </div>
                {/* COLUMNA DE HORA PICO */}
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-black mb-1 tracking-tighter">Hora Pico</p>
                  <p className="text-orange-400 font-bold flex items-center gap-1 text-sm md:text-base">
                    <Clock size={14} /> {cierre.horaPico || "N/A"}
                  </p>
                </div>
              </div>

              {/* Resultado Final */}
              <div className="bg-black/40 px-6 py-4 rounded-2xl border border-zinc-800 min-w-full lg:min-w-[160px] text-center lg:text-right">
                <p className="text-[10px] text-zinc-500 uppercase font-black mb-1">Balance Neto</p>
                <p className={`text-xl font-black ${cierre.balance >= 0 ? 'text-white' : 'text-red-500'}`}>
                  {cierre.balance < 0 ? '-' : ''}${Math.abs(cierre.balance).toLocaleString()}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-24 bg-zinc-900/20 rounded-[40px] border border-dashed border-zinc-800">
            <TrendingUp size={48} className="mx-auto text-zinc-800 mb-4" />
            <p className="text-zinc-400 font-medium">No hay cierres en el historial</p>
            <p className="text-zinc-600 text-sm mt-1">Cuando termines el día, hacé clic en "Cerrar Jornada"</p>
          </div>
        )}
      </div>
    </div>
  );
}