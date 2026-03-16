import { Search, Edit, Trash2, Eye, DollarSign, X, Check, Copy, MessageCircle, UserCheck, UserMinus, Users, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function ListaAlumnos({ alumnos, eliminarAlumno, renovarCuota }) {
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos"); // Estado para el filtro

  // ESTADOS PARA EL MODAL DE RENOVACIÓN
  const [modalRenovacion, setModalRenovacion] = useState(null);
  const [montoRenovar, setMontoRenovar] = useState("");
  const [metodoRenovar, setMetodoRenovar] = useState("Efectivo");
  const [copiado, setCopiado] = useState(false);

  const datosCuenta = {
    alias: "GYM.FUERZA.POWER",
    cbu: "0000003100012345678901",
    titular: "Gimnasio Admin - Prueba"
  };

  // --- CÁLCULOS DE TOTALES ---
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

  // --- FILTRADO LÓGICO ---
  const alumnosFiltrados = alumnos.filter(alumno => {
    const coincideNombre = alumno.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideFiltro = filtroEstado === "Todos" || alumno.estado === filtroEstado;
    return coincideNombre && coincideFiltro;
  });

  return (
    <div className="space-y-8">
      
      {/* SECCIÓN DE RESUMEN (TOTALES) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700/50">
          <div className="flex items-center gap-3 text-zinc-400 mb-1">
            <Users size={16} /> <span className="text-[10px] font-bold uppercase tracking-wider">Total</span>
          </div>
          <p className="text-2xl font-black text-white">{totalAlumnos}</p>
        </div>
        <div className="bg-green-500/5 p-4 rounded-2xl border border-green-500/20">
          <div className="flex items-center gap-3 text-green-500/70 mb-1">
            <UserCheck size={16} /> <span className="text-[10px] font-bold uppercase tracking-wider">Activos</span>
          </div>
          <p className="text-2xl font-black text-green-500">{totalActivos}</p>
        </div>
        <div className="bg-yellow-500/5 p-4 rounded-2xl border border-yellow-500/20">
          <div className="flex items-center gap-3 text-yellow-500/70 mb-1">
            <AlertCircle size={16} /> <span className="text-[10px] font-bold uppercase tracking-wider">Por Vencer</span>
          </div>
          <p className="text-2xl font-black text-yellow-500">{totalPorVencer}</p>
        </div>
        <div className="bg-red-500/5 p-4 rounded-2xl border border-red-500/20">
          <div className="flex items-center gap-3 text-red-500/70 mb-1">
            <UserMinus size={16} /> <span className="text-[10px] font-bold uppercase tracking-wider">Vencidos</span>
          </div>
          <p className="text-2xl font-black text-red-500">{totalVencidos}</p>
        </div>
      </div>

      {/* BARRA DE BÚSQUEDA Y FILTROS RÁPIDOS */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre..."
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-orange-500 transition-colors text-white text-sm"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="flex gap-2 p-1 bg-zinc-800/50 rounded-xl border border-zinc-700 w-full md:w-auto overflow-x-auto">
          {["Todos", "Activo", "Por vencer", "Vencido"].map((estado) => (
            <button
              key={estado}
              onClick={() => setFiltroEstado(estado)}
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all whitespace-nowrap ${
                filtroEstado === estado 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' 
                : 'text-zinc-500 hover:text-white'
              }`}
            >
              {estado === "Por vencer" ? "Próximos" : estado}
            </button>
          ))}
        </div>
      </div>

      {/* Tabla de Alumnos */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 text-[10px] uppercase tracking-[0.2em]">
              <th className="pb-4 font-bold pl-2">Alumno</th>
              <th className="pb-4 font-bold">Último Pago</th>
              <th className="pb-4 font-bold">Estado</th>
              <th className="pb-4 font-bold text-right pr-2">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {alumnosFiltrados.map((alumno) => (
              <tr key={alumno.id} className="hover:bg-zinc-800/30 transition-colors group">
                <td className="py-4 font-bold text-zinc-200 pl-2">{alumno.nombre}</td>
                <td className="py-4 text-zinc-500 text-sm">{alumno.fechaInscripcion}</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider ${
                    alumno.estado === 'Activo' ? 'bg-green-500/10 text-green-500' :
                    alumno.estado === 'Por vencer' ? 'bg-yellow-500/10 text-yellow-500' :
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {alumno.estado}
                  </span>
                </td>
                <td className="py-4 text-right space-x-1 pr-2">
                  <button 
                    onClick={() => abrirModalRenovacion(alumno)}
                    className="p-2 text-zinc-500 hover:text-orange-500 hover:bg-orange-500/10 rounded-lg transition-all"
                    title="Renovar Cuota"
                  >
                    <DollarSign size={18} />
                  </button>
                  <button 
                    onClick={() => eliminarAlumno(alumno.id)} 
                    className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {alumnosFiltrados.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-600 italic text-sm">No se encontraron alumnos con estos criterios.</p>
          </div>
        )}
      </div>

      {/* EL MODAL DE RENOVACIÓN (Sigue igual que antes, con el QR que pusimos) */}
      {modalRenovacion && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-6 text-center">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-black bg-orange-600 text-white px-3 py-1 rounded-full uppercase">Cobro de Cuota</span>
                <button onClick={() => setModalRenovacion(null)} className="text-zinc-500 hover:text-white"><X size={20} /></button>
              </div>

              <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-tight">{modalRenovacion.nombre}</h3>

              <div className="space-y-4 mb-6">
                <div className="text-left">
                  <label className="text-[10px] text-zinc-500 uppercase font-bold mb-1 ml-1 block">Monto</label>
                  <input 
                    type="number"
                    className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-xl text-white outline-none focus:border-orange-500"
                    value={montoRenovar}
                    onChange={(e) => setMontoRenovar(e.target.value)}
                  />
                </div>
                <div className="text-left">
                  <label className="text-[10px] text-zinc-500 uppercase font-bold mb-1 ml-1 block">Medio de Pago</label>
                  <select 
                    className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-xl text-white outline-none appearance-none"
                    value={metodoRenovar}
                    onChange={(e) => setMetodoRenovar(e.target.value)}
                  >
                    <option value="Efectivo">💵 Efectivo</option>
                    <option value="Transferencia">📱 Transferencia</option>
                  </select>
                </div>
              </div>

              {metodoRenovar === "Transferencia" && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <button onClick={() => copiarTexto(datosCuenta.alias)} className="w-full bg-zinc-800/50 p-3 rounded-xl border border-zinc-700 flex justify-between items-center mb-4">
                    <div className="text-left font-mono text-xs text-white uppercase"><p className="text-[8px] text-zinc-500">Alias</p>{datosCuenta.alias}</div>
                    {copiado ? <Check size={16} className="text-green-500" /> : <Copy size={16} className="text-zinc-600" />}
                  </button>
                  <div className="bg-white p-2 rounded-xl inline-block mb-4 shadow-xl border-4 border-white">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://wa.me/5493815984648?text=Hola!%20Renové%20mi%20cuota.%20Aquí%20va%20el%20comprobante.`} 
                      alt="QR WhatsApp" 
                      className="w-28 h-28"
                    />
                  </div>
                </div>
              )}

              <button 
                onClick={confirmarRenovacion}
                className="w-full bg-white hover:bg-zinc-200 text-black font-black py-4 rounded-2xl transition-all uppercase text-[10px] tracking-[0.2em] shadow-lg mt-2"
              >
                Confirmar Pago
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}