'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    const token = localStorage.getItem('token');

    if (!token || !storedUsername) {
      router.push('/actividad2');
      return;
    }

    setUsername(storedUsername);
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    router.push('/actividad2');
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600 text-xl">Cargando...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <Link href="/" className="text-blue-600 hover:underline">
              Ir al inicio
            </Link>
          </div>

          <div className="bg-green-50 border border-green-300 rounded p-6 mb-6">
            <h2 className="text-xl font-bold text-green-700 mb-2">
              ¡Bienvenido, {username}!
            </h2>
            <p className="text-gray-600">
              Tu sesión está protegida con JWT y tu contraseña fue hasheada con Argon2.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-300 rounded p-6 mb-6">
            <h3 className="font-bold text-blue-700 mb-3">
               Características de Seguridad Implementadas:
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Autenticación con JWT</li>
              <li>Contraseña hasheada con Argon2id</li>
              <li>reCAPTCHA Enterprise para validar acciones</li>
              <li>Validación de email único</li>
              <li>Usuario único en la base de datos</li>
            </ul>
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded transition"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </main>
  );
}
