import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

// --- Datos de Ejemplo (Simulando DB/Storage) ---
const INITIAL_FILES = [
  { id: 'f_1', name: 'Poliza_Auto_JP.pdf', size: '1.2 MB', type: 'application/pdf', uploadedAt: '2023-10-25' },
  { id: 'f_2', name: 'Foto_Siniestro_1.jpg', size: '3.5 MB', type: 'image/jpeg', uploadedAt: '2023-10-26' },
];

const FileManager = () => {
  const [files, setFiles] = useState(INITIAL_FILES);
  const [uploadProgress, setUploadProgress] = useState({}); // Para simular progreso por archivo

  // --- Manejo de Drop de Archivos ---
  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach((file) => {
      // Simular ID único
      const fileId = `f_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Iniciar "subida" simulada
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));

      // Simular progreso de subida
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);

          // Archivo "subido" completamente
          const newFile = {
            id: fileId,
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
            type: file.type,
            uploadedAt: new Date().toISOString().split('T')[0]
          };
          setFiles(prev => [newFile, ...prev]);

          // Limpiar progreso después de un momento
          setTimeout(() => {
            setUploadProgress(prev => {
              const newState = { ...prev };
              delete newState[fileId];
              return newState;
            });
          }, 1000);
        } else {
          setUploadProgress(prev => ({ ...prev, [fileId]: Math.floor(progress) }));
        }
      }, 300);
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  // --- Eliminar Archivo ---
  const handleDelete = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  return (

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
         <header className="bg-white p-4 border-b text-center rounded-t-2xl">
        <h1 className="text-xl font-semibold text-black">Convivencia Inteligente</h1>
      </header>
      <div className='p-6'>

        <div className="text-xl font-bold text-gray-800 mb-2 flex items-center">

          Fuentes de Datos
        </div>
        <div className='pb-5'>
          Gestiona tus fuentes de datos para la biblioteca.
        </div>
        {/* --- Área de Drop --- */}
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }`}
        >
          <input {...getInputProps()} />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          {isDragActive ? (
            <p className="text-blue-600 font-medium">¡Suelta los archivos aquí!</p>
          ) : (
            <div>
              <p className="text-gray-700 font-medium">Arrastra y suelta archivos aquí, o haz clic para seleccionar</p>
              <p className="text-gray-400 text-sm mt-1">Soporta PDF, Imágenes, DOCX (Máx. 10MB)</p>
            </div>
          )}
        </div>

        {/* --- Lista de Archivos en Progreso --- */}
        {Object.keys(uploadProgress).length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="text-sm font-semibold text-gray-600">Subiendo...</h3>
            {Object.entries(uploadProgress).map(([id, progress]) => (
              <div key={id} className="bg-gray-50 p-3 rounded-md border border-gray-200">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">Subiendo archivo...</span>
                  <span className="text-blue-600 font-medium">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- Lista de Archivos Cargados --- */}
        <div className="mt-8 flex-1 overflow-y-auto">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">Archivos del Caso ({files.length})</h3>
          {files.length === 0 ? (
            <p className="text-gray-500 text-sm italic">No hay archivos adjuntos todavía.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {files.map((file) => (
                <li key={file.id} className="py-3 flex items-center justify-between group">
                  <div className="flex items-center">
                    {/* Icono según tipo de archivo */}
                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                      {file.type.includes('pdf') ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      ) : file.type.includes('image') ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 truncate max-w-[200px]" title={file.name}>{file.name}</p>
                      <p className="text-xs text-gray-500">{file.size} • {file.uploadedAt}</p>
                    </div>
                  </div>
                  {/* Acciones */}
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors" title="Descargar">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(file.id)}
                      className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                      title="Eliminar"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

    </div>
  );
};

export default FileManager;