import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ListaAlumnos from './components/ListaAlumnos';
import FormularioInscripcion from './components/FormularioInscripcion';
import Caja from './components/Caja';
import Asistencia from './components/Asistencia';
import Reportes from './components/Reportes'; 

function App() {
  const [vista, setVista] = useState('alumnos');

  const calcularEstado = (fechaInscripcion) => {
    const inicio = new Date(fechaInscripcion + 'T00:00:00');
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const diferenciaMili = hoy - inicio;
    const diasDiferencia = Math.floor(diferenciaMili / (1000 * 60 * 60 * 24));
    if (diasDiferencia >= 30) return "Vencido";
    if (diasDiferencia >= 27) return "Por vencer";
    return "Activo";
  };

  const [alumnos, setAlumnos] = useState(() => {
    const guardados = localStorage.getItem('gym_alumnos');
    if (guardados) {
      const lista = JSON.parse(guardados);
      return lista.map(a => ({ ...a, estado: calcularEstado(a.fechaInscripcion) }));
    }
    return [{ id: 1, nombre: "Ulises Vencido", fechaInscripcion: "2024-04-01", estado: "Vencido", monto: 5000, metodo: "Efectivo" }];
  });

  const [asistencias, setAsistencias] = useState(() => {
    const guardadas = localStorage.getItem('gym_asistencias');
    return guardadas ? JSON.parse(guardadas) : [];
  });

  const [gastos, setGastos] = useState(() => {
    const guardados = localStorage.getItem('gym_gastos');
    return guardados ? JSON.parse(guardados) : [];
  });

  const [historialCierres, setHistorialCierres] = useState(() => {
    const guardados = localStorage.getItem('gym_historial_cierres');
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    localStorage.setItem('gym_alumnos', JSON.stringify(alumnos));
  }, [alumnos]);

  useEffect(() => {
    localStorage.setItem('gym_asistencias', JSON.stringify(asistencias));
  }, [asistencias]);

  useEffect(() => {
    localStorage.setItem('gym_gastos', JSON.stringify(gastos));
  }, [gastos]);

  useEffect(() => {
    localStorage.setItem('gym_historial_cierres', JSON.stringify(historialCierres));
  }, [historialCierres]);

  const realizarCierreJornada = () => {
    const hoyStr = new Date().toLocaleDateString();
    const hoyIso = new Date().toISOString().split('T')[0];
    const ingresosHoy = alumnos.filter(a => a.fechaInscripcion === hoyIso).reduce((total, a) => total + (Number(a.monto) || 0), 0);
    const gastosHoy = gastos.filter(g => g.fecha === hoyIso).reduce((total, g) => total + (Number(g.monto) || 0), 0);
    const registrosHoy = asistencias.filter(as => as.fecha === hoyStr);
    
    let horaPicoFinal = "Sin datos";
    if (registrosHoy.length > 0) {
      const horas = registrosHoy.map(r => r.hora ? r.hora.split(':')[0] : null).filter(h => h !== null);
      if (horas.length > 0) {
        const conteo = horas.reduce((acc, h) => { acc[h] = (acc[h] || 0) + 1; return acc; }, {});
        const maxHora = Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b);
        horaPicoFinal = `${maxHora}:00 hs`;
      }
    }

    const nuevoCierre = { id: Date.now(), fecha: hoyStr, ingresos: ingresosHoy, gastos: gastosHoy, balance: ingresosHoy - gastosHoy, asistencias: registrosHoy.length, horaPico: horaPicoFinal };
    setHistorialCierres([nuevoCierre, ...historialCierres]);
    alert("¡Jornada cerrada con éxito!");
  };

  // --- CORRECCIÓN AQUÍ ---
  const agregarAlumno = (nuevoAlumno) => {
    const alumnoConId = { 
      ...nuevoAlumno, 
      id: Date.now(), 
      estado: calcularEstado(nuevoAlumno.fechaInscripcion) // Calcula el estado real al momento
    };
    setAlumnos([...alumnos, alumnoConId]);
    setVista('alumnos');
  };

  const eliminarAlumno = (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar a este alumno?")) {
      setAlumnos(alumnos.filter(a => a.id !== id));
    }
  };

  // --- CORRECCIÓN AQUÍ ---
  const renovarCuota = (id, nuevoMonto, nuevoMetodo) => {
    const hoy = new Date().toISOString().split('T')[0];
    const nuevaLista = alumnos.map(alumno => {
      if (alumno.id === id) {
        return { 
          ...alumno, 
          fechaInscripcion: hoy, 
          estado: calcularEstado(hoy), // Se pone en Activo porque 'hoy' es reciente
          monto: nuevoMonto, 
          metodo: nuevoMetodo 
        };
      }
      return alumno;
    });
    setAlumnos(nuevaLista);
    alert("¡Cuota renovada!");
  };

  const agregarGasto = (nuevoGasto) => {
    const gastoConId = { ...nuevoGasto, id: Date.now() };
    setGastos([...gastos, gastoConId]);
  };

  const eliminarGasto = (id) => {
    setGastos(gastos.filter(g => g.id !== id));
  };

  const toggleAsistencia = (alumnoId) => {
    const ahora = new Date();
    const hoyStr = ahora.toLocaleDateString();
    const horaStr = ahora.getHours() + ":" + ahora.getMinutes().toString().padStart(2, '0');
    const yaEstaPresente = asistencias.find(asist => asist.id === alumnoId && asist.fecha === hoyStr);
    if (yaEstaPresente) {
      setAsistencias(asistencias.filter(asist => !(asist.id === alumnoId && asist.fecha === hoyStr)));
    } else {
      setAsistencias([...asistencias, { id: alumnoId, fecha: hoyStr, hora: horaStr }]);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-black text-white font-sans overflow-x-hidden">
      <Sidebar setVista={setVista} />

      <main className="flex-1 p-4 md:p-8 w-full max-w-full">
        <header className="mb-6 md:mb-10">
          <h1 className="text-2xl md:text-3xl font-bold capitalize tracking-tight text-zinc-100">
            {vista === 'registrar' ? 'Inscribir Nuevo' : vista.replace('-', ' ')}
          </h1>
          <div className="h-1 w-16 md:w-20 bg-orange-600 mt-2 rounded-full"></div>
        </header>

        <section className="bg-zinc-900/40 border border-zinc-800/60 rounded-2xl md:rounded-3xl p-4 md:p-6 backdrop-blur-sm overflow-x-auto shadow-xl">
          {vista === 'alumnos' && <ListaAlumnos alumnos={alumnos} eliminarAlumno={eliminarAlumno} renovarCuota={renovarCuota} />}
          {vista === 'registrar' && <FormularioInscripcion agregarAlumno={agregarAlumno} />}
          {vista === 'caja' && <Caja alumnos={alumnos} gastos={gastos} agregarGasto={agregarGasto} eliminarGasto={eliminarGasto} />}
          {vista === 'asistencia' && <Asistencia alumnos={alumnos} asistencias={asistencias} toggleAsistencia={toggleAsistencia} setAsistencias={setAsistencias} />}
          {vista === 'reportes' && <Reportes historial={historialCierres} realizarCierre={realizarCierreJornada} />}
        </section>
      </main>
    </div>
  );
}

export default App;
