'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Actividad1() {
  const [input, setInput] = useState('');
  const [hash, setHash] = useState('');
  const [loading, setLoading] = useState(false);

  const handleHash = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/hash-argon2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });
      const data = await response.json();
      setHash(data.hash);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-blue-600 hover:underline mb-4 block">
          ← Volver al inicio
        </Link>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Actividad 1: Hashing Seguro con Argon2
          </h1>
          
          <p className="text-gray-600 mb-6">
            Argon2 es un algoritmo de hashing criptográfico seguro. Ideal para contraseñas.
          </p>
          
          <form onSubmit={handleHash} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Ingresa texto para hashear:
              </label>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ej: mi_contraseña_123"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded transition"
            >
              {loading ? 'Hasheando...' : 'Hashear'}
            </button>
          </form>
          
          {hash && (
            <div className="mt-8 p-4 bg-gray-50 rounded border border-gray-300">
              <h2 className="font-bold text-gray-800 mb-2">Hash Argon2:</h2>
              <p className="text-sm text-gray-700 break-all font-mono">{hash}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
