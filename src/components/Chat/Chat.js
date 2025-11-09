import React, { useState, useRef, useEffect } from 'react';

// --- Datos de Ejemplo (Simulando la DB) ---
const INITIAL_MESSAGES = [
  {
    id: 'msg_1',
    role: 'user',
    content: 'Hola, necesito información sobre mis pólizas.',
    createdAt: new Date('2023-10-27T10:00:00Z')
  },
  {
    id: 'msg_2',
    role: 'model',
    content: '¡Hola! Claro, puedo ayudarte con eso. ¿Podrías especificar qué tipo de póliza te interesa revisar (auto, salud, hogar)?',
    createdAt: new Date('2023-10-27T10:00:05Z')
  }
];

// --- Componente Principal ---
const ChatInterface = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll al último mensaje
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputPrompt.trim()) return;

    // 1. Agregar mensaje del usuario inmediatamente
    const userMessage = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      content: inputPrompt,
      createdAt: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputPrompt('');
    setIsLoading(true);

    // 2. Simular llamada al backend/Gemini (delay de 1.5s)
    setTimeout(() => {
      const botResponse = {
        id: `msg_${Date.now()}_model`,
        role: 'model',
        content: 'Esta es una respuesta simulada de Gemini Enterprise. Aquí iría la información real recuperada de tus documentos.',
        createdAt: new Date(),
        // Ejemplo de citación simulada
        citations: [
            { title: "Manual de Usuario 2024", url: "#" }
        ]
      };
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-white rounded-2xl mb-2 drop-shadow-xl">
      {/* --- Header del Chat --- */}
      <header className="bg-white p-4 border-b text-center rounded-t-2xl">
        <h1 className="text-xl font-semibold text-black">Convivencia Inteligente</h1>
      </header>

      {/* --- Área de Mensajes (Scrollable) --- */}
      <main className="flex-1 overflow-y-auto p-10 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {/* Avatar del Bot (solo si es mensaje del modelo) */}
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center mr-2 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot-icon lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
              </div>
            )}

            {/* Burbuja de Mensaje */}
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                msg.role === 'user'
                  ? 'bg-black text-white rounded-br-none'
                  : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              
              {/* Sección de Citaciones (si existen) */}
              {msg.citations && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500 font-medium mb-1">Fuentes:</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.citations.map((cite, idx) => (
                       <a 
                         key={idx} 
                         href={cite.url} 
                         className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                         onClick={(e) => e.preventDefault()} // Prevenir navegación real en demo
                       >
                         📄 {cite.title}
                       </a>
                    ))}
                  </div>
                </div>
              )}

              <span className={`text-[10px] block mt-1 text-right ${msg.role === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>
                {msg.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {/* Indicador de "Escribiendo..." */}
        {isLoading && (
          <div className="flex justify-start items-center">
             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">🤖</div>
             <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
               <div className="flex space-x-1">
                 <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                 <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                 <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
               </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* --- Área de Input --- */}
      <footer className="bg-white p-4 border-t border-gray-200 rounded-2xl">
        <form onSubmit={handleSendMessage} className="flex gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Escribe tu mensaje aquí..."
            className="flex-1 border border-gray-300 rounded-full px-6 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputPrompt.trim()}
            className={`rounded-full p-3 w-12 h-12 flex items-center justify-center transition-colors ${
                isLoading || !inputPrompt.trim() 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {/* Icono de enviar (Paper airplane) */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5">
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default ChatInterface;