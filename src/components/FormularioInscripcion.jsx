import { useState } from 'react';
import { Save, User, DollarSign, CreditCard, X, Copy, Check, MessageCircle, QrCode } from 'lucide-react';

export default function FormularioInscripcion({ agregarAlumno }) {
  const [formData, setFormData] = useState({
    nombre: '',
    monto: '',
    metodo: 'Efectivo',
    fecha: new Date().toISOString().split('T')[0]
  });

  // --- ESTADOS PARA EL MODAL ---
  const [mostrarModal, setMostrarModal] = useState(false);
  const [copiado, setCopiado] = useState(false);

  // DATOS FICTICIOS (Luego los cambias por los reales)
  const datosCuenta = {
    alias: "GYM.FUERZA.POWER",
    cbu: "0000003100012345678901",
    titular: "Gimnasio Admin - Prueba"
  };

  const copiarTexto = (texto) => {
    navigator.clipboard.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const finalizarRegistro = () => {
    agregarAlumno({
      nombre: formData.nombre,
      monto: Number(formData.monto),
      metodo: formData.metodo,
      fechaInscripcion: formData.fecha
    });

    setFormData({
      nombre: '',
      monto: '',
      metodo: 'Efectivo',
      fecha: new Date().toISOString().split('T')[0]
    });
    
    setMostrarModal(false);
    alert(`¡Alumno registrado con éxito!`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Si es transferencia, abrimos modal. Si es efectivo, registra directo.
    if (formData.metodo === 'Transferencia') {
      setMostrarModal(true);
    } else {
      finalizarRegistro();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-900/80 p-8 rounded-2xl border border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="space-y-2">
            <label className="text-sm text-zinc-400 flex items-center gap-2">
              <User size={16} /> Nombre Completo
            </label>
            <input
              required
              type="text"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-orange-500 outline-none transition-all text-white"
              placeholder="Ej: Juan Pérez"
              value={formData.nombre}
              onChange={(e) => setFormData({...formData, nombre: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-zinc-400">Fecha de Ingreso</label>
            <input
              type="date"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-zinc-300 outline-none"
              value={formData.fecha}
              onChange={(e) => setFormData({...formData, fecha: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-zinc-400 flex items-center gap-2">
              <DollarSign size={16} /> Monto a Cobrar
            </label>
            <input
              required
              type="number"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-orange-500 outline-none transition-all text-white"
              placeholder="0.00"
              value={formData.monto}
              onChange={(e) => setFormData({...formData, monto: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-zinc-400 flex items-center gap-2">
              <CreditCard size={16} /> Método de Pago
            </label>
            <select 
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 focus:border-orange-500 outline-none appearance-none text-white"
              value={formData.metodo}
              onChange={(e) => setFormData({...formData, metodo: e.target.value})}
            >
              <option value="Efectivo" className="bg-zinc-900">💵 Efectivo</option>
              <option value="Transferencia" className="bg-zinc-900">📱 Transferencia</option>
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-orange-900/20"
        >
          <Save size={20} />
          REGISTRAR INSCRIPCIÓN
        </button>
      </form>

      {/* --- VENTANA EMERGENTE (MODAL) --- */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-6 text-center">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-black bg-orange-500/10 text-orange-500 px-3 py-1 rounded-full uppercase tracking-widest">Pago Digital</span>
                <button onClick={() => setMostrarModal(false)} className="text-zinc-500 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">Datos de Cuenta</h3>
              <p className="text-zinc-500 text-sm mb-6 italic">Monto: ${formData.monto}</p>

              <div className="space-y-3 mb-6">
                {/* ALIAS */}
                <button 
                  onClick={() => copiarTexto(datosCuenta.alias)}
                  className="w-full bg-zinc-800 hover:bg-zinc-700 p-4 rounded-2xl border border-zinc-700 flex justify-between items-center transition-all group"
                >
                  <div className="text-left">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">Alias de cuenta</p>
                    <p className="text-white font-mono font-bold">{datosCuenta.alias}</p>
                  </div>
                  {copiado ? <Check size={18} className="text-green-500" /> : <Copy size={18} className="text-zinc-600 group-hover:text-zinc-400" />}
                </button>

                {/* CBU / TITULAR */}
                <div className="w-full bg-zinc-800/30 p-4 rounded-2xl border border-zinc-800 text-left">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter mb-1">CBU / Titular</p>
                  <p className="text-zinc-300 text-[11px] font-mono break-all mb-1">{datosCuenta.cbu}</p>
                  <p className="text-white text-xs font-bold">{datosCuenta.titular}</p>
                </div>
              </div>

{/* QR REAL A WHATSAPP */}
<div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-xl border-4 border-white">
  <img 
    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://wa.me/5493815984648?text=Hola!%20Acabo%20de%20hacer%20la%20transferencia.%20Aquí%20te%20envío%20el%20comprobante.`} 
    alt="QR WhatsApp" 
    className="w-32 h-32"
  />
</div>

<a 
  href="https://wa.me/5493815984648?text=Hola!%20Acabo%20de%20hacer%20la%20transferencia.%20Aquí%20te%20envío%20el%20comprobante." 
  target="_blank" 
  className="flex items-center justify-center gap-2 text-green-500 font-bold hover:text-green-400 transition-colors text-sm mb-6"
>
  <MessageCircle size={18} />
  Enviar comprobante por WhatsApp
</a>

              <button 
                onClick={finalizarRegistro}
                className="w-full bg-white hover:bg-zinc-200 text-black font-black py-4 rounded-2xl transition-all uppercase text-sm tracking-widest shadow-lg"
              >
                Confirmar y Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}