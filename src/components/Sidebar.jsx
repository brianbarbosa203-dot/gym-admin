import { Users, ClipboardCheck, Wallet, UserPlus, BarChart3 } from 'lucide-react';

export default function Sidebar({ setVista }) {
  const menuItems = [
    { id: 'alumnos', label: 'Alumnos', icon: <Users size={20} /> },
    { id: 'registrar', label: 'Inscribir', icon: <UserPlus size={20} /> },
    { id: 'asistencia', label: 'Asistencia', icon: <ClipboardCheck size={20} /> },
    { id: 'caja', label: 'Caja', icon: <Wallet size={20} /> },
    { id: 'reportes', label: 'Reportes', icon: <BarChart3 size={20} /> },
  ];

  return (
    /* CAMBIO: w-full y h-auto en móvil (superior), w-64 y h-screen en PC (lateral) */
    <div className="w-full md:w-64 h-auto md:h-screen bg-zinc-900 border-b md:border-b-0 md:border-r border-zinc-800 p-4 flex flex-col">
      
      {/* Título: centrado en móvil, a la izquierda en PC */}
      <h2 className="text-orange-500 font-black text-xl md:text-2xl mb-4 md:mb-10 px-2 italic tracking-tighter text-center md:text-left">
        GYM ADMIN
      </h2>

      {/* Navegación: horizontal en móvil con scroll, vertical en PC */}
      <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible gap-1 md:gap-0 pb-2 md:pb-0">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setVista(item.id)}
            /* Ajustamos el padding y la dirección para que en móvil entren todos los botones */
            className="flex-1 md:w-full flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 text-zinc-400 hover:text-white hover:bg-zinc-800 p-2 md:p-3 rounded-xl transition-all mb-0 md:mb-2 group min-w-[70px] md:min-w-0"
          >
            <span className="group-hover:text-orange-500 transition-colors">
              {item.icon}
            </span>
            {/* Texto: muy chiquito en móvil, normal en PC */}
            <span className="text-[10px] md:text-sm md:font-medium text-center">{item.label}</span>
          </button>
        ))}
      </nav>
      
      {/* Footer: oculto en móvil para ahorrar espacio */}
      <div className="hidden md:block mt-auto p-2 border-t border-zinc-800 pt-4">
        <p className="text-[10px] text-zinc-600 font-black uppercase text-center">v2.0</p>
      </div>
    </div>
  );
}