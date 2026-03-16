import { useState } from 'react';
import { CheckCircle, Search, UserCheck, AlertTriangle, BarChart3, History, XCircle, Clock, Trash2 } from 'lucide-react';

export default function Asistencia({ alumnos, asistencias, toggleAsistencia, setAsistencias }) {
  const [busqueda, setBusqueda] = useState("");
  const [verEstadisticas, setVerEstadisticas] = useState(false);
  const hoy = new Date().toLocaleDateString();

  // IDs de los presentes hoy
  const presentesHoy = asistencias.filter(asist => asist.fecha === hoy);
  const presentesHoyIds = presentesHoy.map(asist => asist.id);

  // --- NUEVA FUNCIÓN PARA LIMPIAR ---
  const limpiarAsistenciaDelDia = () => {
    if (window.confirm("¿Estás seguro de que quieres poner el contador en 0 y borrar las entradas de hoy?")) {
      const otrasFechas = asistencias.filter(asist => asist.fecha !== hoy);
      setAsistencias(otrasFechas);
    }
  };

  // Filtrar alumnos por nombre
  const alumnosFiltrados = alumnos.filter(alumno =>
    alumno.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Lógica para el gráfico de barras (Afluencia por hora)
  const datosHorarios = Array(24).fill(0);
  presentesHoy.forEach(as => {
    if (as.hora) {
      const hora = parseInt(as.hora.split(':')[0]);
      datosHorarios[hora]++;
    }
  });

  const fechaVisible = new Date().toLocaleDateString('es-AR', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  });

  return (
    <div className="space-y-6">
      {/* HEADER CON SELECTOR DE VISTA */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-zinc-900/80 p-5 rounded-2xl border border-zinc-800">
        <div className="flex gap-2 p-1 bg-black rounded-xl border border-zinc-800">
          <button 
            onClick={() => setVerEstadisticas(false)}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${!verEstadisticas ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Registro Entrada
          </button>
          <button 
            onClick={() => setVerEstadisticas(true)}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${verEstadisticas ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <span className="flex items-center gap-2"><BarChart3 size={14}/> Estadísticas</span>
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-black tracking-tighter">Presentes Hoy</p>
            <p className="text-2xl font-black text-white leading-none">{presentesHoyIds.length}</p>
          </div>
          
          {/* BOTÓN AGREGADO AQUÍ */}
          <button 
            onClick={limpiarAsistenciaDelDia}
            className="p-2.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all"
            title="Limpiar registros de hoy"
          >
            <Trash2 size={20} />
          </button>

          <div className="h-10 w-[1px] bg-zinc-800 hidden md:block"></div>
          <p className="text-zinc-400 capitalize text-sm font-medium">{fechaVisible}</p>
        </div>
      </div>

      {!verEstadisticas ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* COLUMNA PRINCIPAL: BUSCADOR Y LISTA */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
              <input
                type="text"
                placeholder="Escribir nombre del alumno..."
                className="w-full bg-zinc-800/50 border border-zinc-700 rounded-2xl py-4 pl-12 pr-4 focus:border-orange-500 outline-none text-white transition-all shadow-inner"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {alumnosFiltrados.map((alumno) => {
                const yaVino = presentesHoyIds.includes(alumno.id);
                return (
                  <div key={alumno.id} className={`p-4 rounded-2xl border transition-all flex justify-between items-center ${yaVino ? 'bg-green-500/5 border-green-500/30' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'}`}>
                    <div className="flex flex-col">
                      <p className={`font-bold ${yaVino ? 'text-green-500' : 'text-zinc-200'}`}>{alumno.nombre}</p>
                      <span className={`text-[9px] font-black uppercase ${alumno.estado === 'Vencido' ? 'text-red-500' : alumno.estado === 'Por vencer' ? 'text-yellow-500' : 'text-zinc-500'}`}>
                        {alumno.estado}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleAsistencia(alumno.id)}
                      className={`p-2.5 rounded-xl transition-all ${yaVino ? 'bg-zinc-800 text-red-500 hover:bg-red-500 hover:text-white' : 'bg-orange-600 text-white hover:bg-orange-500 shadow-md'}`}
                      title={yaVino ? "Quitar Asistencia" : "Marcar Entrada"}
                    >
                      {yaVino ? <XCircle size={22} /> : <UserCheck size={22} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* COLUMNA LATERAL: RECIÉN LLEGADOS */}
          <div className="bg-zinc-900/80 p-6 rounded-3xl border border-zinc-800 h-fit">
            <h3 className="text-xs font-black text-zinc-500 uppercase mb-5 flex items-center gap-2 tracking-widest">
              <History size={16} className="text-orange-500" /> Últimos ingresos
            </h3>
            <div className="space-y-4">
              {presentesHoy.length > 0 ? (
                presentesHoy.slice(-5).reverse().map((asist, i) => {
                  const alu = alumnos.find(a => a.id === asist.id);
                  return (
                    <div key={i} className="flex items-center justify-between border-l-2 border-orange-600 pl-3 py-1 bg-white/5 rounded-r-lg pr-2">
                      <p className="text-xs font-bold text-zinc-300 truncate max-w-[100px]">{alu?.nombre}</p>
                      <span className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                        <Clock size={10} /> {asist.hora || "--:--"}
                      </span>
                    </div>
                  );
                })
              ) : (
                <p className="text-[10px] text-zinc-600 italic">No hay registros hoy</p>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* VISTA DE ESTADÍSTICAS POR HORA */
        <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
          <div className="text-center mb-10">
            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Afluencia Horaria</h3>
            <p className="text-zinc-500 text-sm">Horas con mayor registro de entradas hoy</p>
          </div>

          <div className="flex items-end justify-between gap-1 h-48 max-w-2xl mx-auto border-b border-zinc-800 pb-2">
            {[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].map(hora => {
              const cant = datosHorarios[hora] || 0;
              const maxCant = Math.max(...datosHorarios, 1);
              const altura = (cant / maxCant) * 100;

              return (
                <div key={hora} className="group relative flex flex-col items-center flex-1">
                  {cant > 0 && (
                    <span className="absolute -top-6 text-[10px] font-black text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      {cant}
                    </span >
                  )}
                  <div 
                    className={`w-full max-w-6 rounded-t-md transition-all duration-700 ease-out ${cant > 0 ? 'bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.3)]' : 'bg-zinc-800/40'}`}
                    style={{ height: `${cant > 0 ? altura : 5}%` }}
                  ></div>
                  <span className={`text-[9px] mt-3 font-bold ${cant > 0 ? 'text-zinc-200' : 'text-zinc-600'}`}>{hora}h</span>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex justify-center gap-6 text-[10px] font-bold uppercase text-zinc-500">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-600 rounded"></div> Concurrencia</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-zinc-800/40 rounded"></div> Sin registros</div>
          </div>
        </div>
      )}
    </div>
  );
}