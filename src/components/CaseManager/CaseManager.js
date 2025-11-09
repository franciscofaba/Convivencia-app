import React, { useState, useMemo } from 'react';

// --- Datos de Ejemplo (Simulando DB) ---
const INITIAL_CASES = [
  { id: 'c_1', title: 'Revisión Póliza Auto Juan Perez', status: 'abierto', date: '2023-10-25' },
  { id: 'c_2', title: 'Siniestro Hogar #5542', status: 'cerrado', date: '2023-10-20' },
  { id: 'c_3', title: 'Consulta Cobertura Salud Maria Gomez', status: 'pendiente', date: '2023-10-27' },
];

const CaseManager = () => {
  const [cases, setCases] = useState(INITIAL_CASES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCase, setSelectedCase] = useState(null); // null significa modo "crear nuevo" o ninguno seleccionado
  const [isCreating, setIsCreating] = useState(false); // Para controlar la vista de formulario

  // Filtrado en tiempo real
  const filteredCases = useMemo(() => {
    return cases.filter(c =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [cases, searchTerm]);

  const handleCreateCase = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newCase = {
      id: `c_${Date.now()}`,
      title: formData.get('title'),
      status: 'abierto',
      date: new Date().toISOString().split('T')[0]
    };
    setCases([newCase, ...cases]);
    setIsCreating(false);
    setSelectedCase(newCase);
  };

  return (
    <div className=" h-screen bg-white rounded-2xl mb-2 drop-shadow-xl overflow-hidden">
           <header className="bg-white p-4 border-b text-center rounded-t-2xl">
        <h1 className="text-xl font-semibold text-black">Convivencia Inteligente</h1>
      </header>

      <div className=" bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 ">
            <h2 className="text-lm font-lightz text-gray-500">Mis Casos</h2>

          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => { setIsCreating(true); setSelectedCase(null); }}
              className="bg-neutral-900 text-white px-3 py-1 rounded-md text-sm hover:bg-neutral-800 transition-colors flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Nuevo Caso
            </button>
                 {/* Barra de Búsqueda */}
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar casos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl shadow-sm text-sm focus:ring-blue-500 focus:border-blue-500"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute left-2 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          </div>
     
        </div>

        {/* Lista de Casos */}
        <div className=" overflow-y-auto m-5 rounded-lg bg-neutral-50 h-96 border">
          {filteredCases.length === 0 ? (
            <p className="text-center text-gray-500 py-8 text-sm">No se encontraron casos.</p>
          ) : (
            <ul className="divide-y mt-2">
              {filteredCases.map((c) => (
                <li
                  key={c.id}
                  onClick={() => { setSelectedCase(c); setIsCreating(false); }}
                  className={`p-4 cursor-pointer bg-white rounded-lg shadow-lg m-1 hover:bg-blue-50 transition-colors ${selectedCase?.id === c.id ? 'bg-blue-100 ' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-sm font-medium text-gray-900 truncate pr-2">{c.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      c.status === 'abierto' ? 'bg-green-100 text-green-800' :
                      c.status === 'cerrado' ? 'bg-gray-100 text-gray-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{c.date}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* --- Área Principal --- */}
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        {isCreating ? (
          // --- Formulario de Creación ---
          <div className="max-w-2xl mx-auto w-full bg-white p-8 rounded-xl shadow-sm border border-gray-200 z-40 origin center">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Crear Nuevo Caso</h2>
            <form onSubmit={handleCreateCase} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Título del Caso</label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  required
                  placeholder="Ej: Consulta Póliza #12345"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Descripción Inicial</label>
                <textarea
                  id="description"
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Detalles iniciales del requerimiento..."
                ></textarea>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-black text-white rounded-md hover:bg-blue-700 font-medium"
                >
                  Crear Caso
                </button>
              </div>
            </form>
          </div>
        )  : (
          // --- Estado Vacio (Ningún caso seleccionado) ---
          <div className="flex-1 flex items-center justify-center text-gray-400 a">
       
          </div>
        )}
      </main>
    </div>
  );
};

export default CaseManager;