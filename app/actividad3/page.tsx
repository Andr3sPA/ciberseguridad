'use client';

import { useState } from 'react';
import Link from 'next/link';
import DOMPurify from 'isomorphic-dompurify';

export default function Actividad3() {
  const [input, setInput] = useState('');
  const [displayRaw, setDisplayRaw] = useState('');
  const [displaySafe, setDisplaySafe] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDisplayRaw(input);
    setDisplaySafe(DOMPurify.sanitize(input));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-blue-600 hover:underline mb-4 block">
          ← Volver al inicio
        </Link>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Actividad 3: Protección contra XSS
          </h1>
          
          <p className="text-gray-600 mb-6">
            Ingresa texto (incluyendo HTML/JavaScript) para ver cómo se protege contra XSS.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 mb-8">
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Ingresa texto/HTML:
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Prueba ingresando: <img src=x onerror=alert('XSS')> o <script>alert('XSS')</script>"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-600 h-24"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition"
            >
              Procesar
            </button>
          </form>

          {displayRaw && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-red-50 rounded border border-red-300">
                <h2 className="font-bold text-red-700 mb-2">SIN PROTECCIÓN (Vulnerable):</h2>
                <div className="text-sm text-gray-700 break-all font-mono bg-white p-2 rounded border">
                  {displayRaw}
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded border border-green-300">
                <h2 className="font-bold text-green-700 mb-2">CON PROTECCIÓN (Seguro):</h2>
                <div className="text-sm text-gray-700 break-all font-mono bg-white p-2 rounded border">
                  {displaySafe}
                </div>
              </div>
            </div>
          )}

          {displayRaw && (
            <div className="mt-8 p-4 bg-blue-50 rounded border border-blue-300">
              <h2 className="font-bold text-blue-700 mb-2"> Renderizado Seguro:</h2>
              <div 
                className="p-4 bg-white rounded border text-gray-700"
                dangerouslySetInnerHTML={{ __html: displaySafe }}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
