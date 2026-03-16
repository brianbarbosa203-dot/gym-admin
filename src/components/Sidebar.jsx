import { Users, ClipboardCheck, Wallet, UserPlus, BarChart3 } from 'lucide-react';

export default function Sidebar({ setVista }) {
  const menuItems = [
    { id: 'alumnos', label: 'Lista de Alumnos', icon: <Users size={20} /> },
    { id: 'registrar', label: 'Inscribir Nuevo', icon: <UserPlus size={20} /> },
    { id: 'asistencia', label: 'Tomar Asistencia', icon: <ClipboardCheck size={20} /> },
    { id: 'caja', label: 'Control de Caja', icon: <Wallet size={20} /> },
    { id: 'reportes', label: 'Reportes y Cierres', icon: <BarChart3 size={20} /> }, // <-- NUEVO ÍTEM
  ];

  return (
    <div className="w-64 h-screen bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col">
      <h2 className="text-orange-500 font-black text-2xl mb-10 px-2 italic tracking-tighter">GYM ADMIN</h2>
      <nav className="flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setVista(item.id)}
            className="w-full flex items-center gap-3 text-zinc-400 hover:text-white hover:bg-zinc-800 p-3 rounded-xl transition-all mb-2 group"
          >
            <span className="group-hover:text-orange-500 transition-colors">
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      
      {/* Footer del sidebar opcional */}
      <div className="mt-auto p-2 border-t border-zinc-800 pt-4">
        <p className="text-[10px] text-zinc-600 font-black uppercase text-center">Sistema de Gestión v2.0</p>
      </div>
    </div>
  );
}