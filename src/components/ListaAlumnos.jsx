import { Search, Edit, Trash2, Eye, DollarSign, X, Check, Copy, MessageCircle, UserCheck, UserMinus, Users, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function ListaAlumnos({ alumnos, eliminarAlumno, renovarCuota }) {
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");

  const [modalRenovacion, setModalRenovacion] = useState(null);
  const [montoRenovar, setMontoRenovar] = useState("");
  const [metodoRenovar, setMetodoRenovar] = useState("Efectivo");
  const [copiado, setCopiado] = useState(false);

  const datosCuenta = {
    alias: "GYM.FUERZA.POWER",
    cbu: "0000003100012345678901",
    titular: "Gimnasio Admin - Prueba"
  };

  const totalAlumnos = alumnos.length;
  const totalActivos = alumnos.filter(a => a.estado === 'Activo').length;
  const totalPorVencer = alumnos.filter(a => a.estado === 'Por vencer').length;
  const totalVencidos = alumnos.filter(a => a.estado === 'Vencido').length;

  const copiarTexto = (texto) => {
    navigator.clipboard.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const abrirModalRenovacion = (alumno) => {
    setModalRenovacion(alumno);
    setMontoRenovar(alumno.monto || "");
    setMetodoRenovar("Efectivo");
  };

  const confirmarRenovacion = () => {
    renovarCuota(modalRenovacion.id, Number(montoRenovar), metodoRenovar);
    setModalRenovacion(null);
  };

  const alumnosFiltrados = alumnos.filter(alumno => {
    const coincideNombre = alumno.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideFiltro = filtroEstado === "Todos" || alumno.estado === filtroEstado;
    return coincideNombre && coincideFiltro;
  });

  return (
    <div className="space-y-6 md:space-y-8">
      
      {/* TOTALES: 2 columnas en móvil, 4 en PC */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div className="bg-zinc-800/50 p-3 md:p-4 rounded-2xl border border-zinc-700/50">
          <div className="flex items-center gap-2 text-zinc-400 mb-1">
            <Users size={14} /> <span className="text-[9px] md:text-[10px] font-bold uppercase">Total</span>
          </div>
          <p className="text-xl md:text-2xl font-black text-white">{totalAlumnos}</p>
        </div>
        <div className="bg-green-500/5 p-3 md:p-4 rounded-2xl border border-green-500/20">
          <div className="flex items-center gap-2 text-green-500/70 mb-1">
            <UserCheck size={14} /> <span className="text-[9px] md:text-[10px] font-bold uppercase">Activos</span>
          </div>
          <p className="text-xl md:text-2xl font-black text-green-500">{totalActivos}</p>
        </div>
        <div className="bg-yellow-500/5 p-3 md:p-4 rounded-2xl border border-yellow-500/20">
          <div className="flex items-center gap-2 text-yellow-500/70 mb-1">
            <AlertCircle size={14} /> <span className="text-[9px] md:text-[10px] font-bold uppercase">Vencen</span>
          </div>
          <p className="text-xl md:text-2xl font-black text-yellow-500">{totalPorVencer}</p>
        </div>
        <div className="bg-red-500/5 p-3 md:p-4 rounded-2xl border border-red-500/20">
          <div className="flex items-center gap-2 text-red-500/70 mb-1">
            <UserMinus size={14} /> <span className="text-[9px] md:text-[10px] font-bold uppercase">Vencidos</span>
          </div>
          <p className="text-xl md:text-2xl font-black text-red-500">{totalVencidos}</p>
        </div>
      </div>

      {/* BÚSQUEDA Y FILTROS */}
      <div className="flex flex-col gap-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre..."
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-white text-sm outline-none focus:border-orange-500"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["Todos", "Activo", "Por vencer", "Vencido"].map((estado) => (
            <button
              key={estado}
              onClick={() => setFiltroEstado(estado)}
              className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase whitespace-nowrap transition-all ${
                filtroEstado === estado ? 'bg-orange-600 text-white' : 'bg-zinc-800 text-zinc-500'
              }`}
            >
              {estado === "Por vencer" ? "Próximos" : estado}
            </button>
          ))}
        </div>
      </div>

      {/* VISTA PARA PC: TABLA (Se oculta en móviles) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 text-[10px] uppercase tracking-wider">
              <th className="pb-4 font-bold">Alumno</th>
              <th className="pb-4 font-bold">Último Pago</th>
              <th className="pb-4 font-bold">Estado</th>
              <th className="pb-4 font-bold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {alumnosFiltrados.map((alumno) => (
              <tr key={alumno.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="py-4 font-bold text-zinc-200">{alumno.nombre}</td>
                <td className="py-4 text-zinc-500 text-sm">{alumno.fechaInscripcion}</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${
                    alumno.estado === 'Activo' ? 'bg-green-500/10 text-green-500' :
                    alumno.estado === 'Por vencer' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'
                  }`}>
                    {alumno.estado}
                  </span>
                </td>
                <td className="py-4 text-right space-x-1">
                  <button onClick={() => abrirModalRenovacion(alumno)} className="p-2 text-zinc-500 hover:text-orange-500"><DollarSign size={18} /></button>
                  <button onClick={() => eliminarAlumno(alumno.id)} className="p-2 text-zinc-500 hover:text-red-500"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* VISTA PARA MÓVIL: CARDS (Se oculta en PC) */}
      <div className="md:hidden space-y-3">
        {alumnosFiltrados.map((alumno) => (
          <div key={alumno.id} className="bg-zinc-800/40 border border-zinc-700/50 p-4 rounded-2xl flex justify-between items-center">
            <div>
              <p className="font-bold text-white text-base mb-1">{alumno.nombre}</p>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                  alumno.estado === 'Activo' ? 'bg-green-500/10 text-green-500' :
                  alumno.estado === 'Por vencer' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'
                }`}>{alumno.estado}</span>
                <span className="text-[10px] text-zinc-500">{alumno.fechaInscripcion}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => abrirModalRenovacion(alumno)} className="p-3 bg-zinc-800 rounded-xl text-orange-500 border border-zinc-700"><DollarSign size={20} /></button>
              <button onClick={() => eliminarAlumno(alumno.id)} className="p-3 bg-zinc-800 rounded-xl text-red-500 border border-zinc-700"><Trash2 size={20} /></button>
            </div>
          </div>
        ))}
      </div>

      {alumnosFiltrados.length === 0 && (
        <div className="text-center py-10">
          <p className="text-zinc-600 italic text-sm">Sin resultados.</p>
        </div>
      )}

      {/* MODAL DE RENOVACIÓN (Optimizado para móvil) */}
      {modalRenovacion && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-end md:items-center justify-center z-50 p-0 md:p-4">
          <div className="bg-zinc-900 border-t md:border border-zinc-800 w-full max-w-sm rounded-t-[2.5rem] md:rounded-3xl overflow-hidden animate-in slide-in-from-bottom duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-black bg-orange-600 px-3 py-1 rounded-full uppercase">Pago</span>
                <button onClick={() => setModalRenovacion(null)} className="p-2 bg-zinc-800 rounded-full text-zinc-500"><X size={20} /></button>
              </div>
              <h3 className="text-xl font-bold text-white mb-6 text-center uppercase tracking-tighter">{modalRenovacion.nombre}</h3>
              <div className="space-y-4 mb-8">
                <input 
                  type="number" 
                  className="w-full bg-zinc-800 border border-zinc-700 p-4 rounded-2xl text-white outline-none focus:border-orange-500" 
                  value={montoRenovar} 
                  onChange={(e) => setMontoRenovar(e.target.value)}
                  placeholder="Monto"
                />
                <select 
                  className="w-full bg-zinc-800 border border-zinc-700 p-4 rounded-2xl text-white outline-none"
                  value={metodoRenovar}
                  onChange={(e) => setMetodoRenovar(e.target.value)}
                >
                  <option value="Efectivo">💵 Efectivo</option>
                  <option value="Transferencia">📱 Transferencia</option>
                </select>
              </div>

              {metodoRenovar === "Transferencia" && (
                <div className="text-center mb-6 animate-in fade-in zoom-in duration-300">
                  <div className="bg-white p-2 rounded-2xl inline-block mb-4">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://wa.me/5493815984648`} className="w-24 h-24" alt="QR" />
                  </div>
                  <button onClick={() => copiarTexto(datosCuenta.alias)} className="flex items-center justify-center gap-2 w-full text-zinc-400 text-xs font-mono">
                    {datosCuenta.alias} {copiado ? <Check size={14} className="text-green-500"/> : <Copy size={14}/>}
                  </button>
                </div>
              )}

              <button onClick={confirmarRenovacion} className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-2xl uppercase text-[11px] tracking-widest shadow-lg shadow-orange-900/20">
                Confirmar Pago
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}