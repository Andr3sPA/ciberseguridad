import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Actividades de Ciberseguridad
        </h1>
        
        <div className="space-y-4">
          <Link 
            href="/actividad1"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded text-center transition"
          >
            Actividad 1: Hashing Seguro (Argon2)
          </Link>
          
          <Link 
            href="/actividad2"
            className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded text-center transition"
          >
            Actividad 2: Registro y Login con reCAPTCHA
          </Link>
          
          <Link 
            href="/actividad3"
            className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded text-center transition"
          >
            Actividad 3: Protección contra XSS
          </Link>
        </div>
      </div>
    </main>
  );
}
