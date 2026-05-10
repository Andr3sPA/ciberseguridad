'use client';

import { useState } from 'react';
import Link from 'next/link';

declare global {
  interface Window {
    grecaptcha: any;
  }
}

function validatePassword(pwd: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (pwd.length < 8) errors.push('Mínimo 8 caracteres');
  if (!/[A-Z]/.test(pwd)) errors.push('Al menos 1 mayúscula');
  if (!/[0-9]/.test(pwd)) errors.push('Al menos 1 número');
  if (!/[!@#$%^&*]/.test(pwd)) errors.push('Al menos 1 carácter especial (!@#$%^&*)');
  return { valid: errors.length === 0, errors };
}

export default function Actividad2() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);

  const getRecaptchaToken = async (action: string): Promise<string> => {
    return new Promise((resolve) => {
      if (window.grecaptcha) {
        window.grecaptcha.enterprise.ready(async () => {
          const token = await window.grecaptcha.enterprise.execute(
            '6LdF9-IsAAAAAMIxpbzzzR7ia1cJ6q1SvJlIj-kO',
            { action }
          );
          resolve(token);
        });
      } else {
        resolve('');
      }
    });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar contraseña
    const pwdValidation = validatePassword(password);
    if (!pwdValidation.valid) {
      setPasswordErrors(pwdValidation.errors);
      setMessage('');
      return;
    }
    
    setLoading(true);
    setMessage('');
    setPasswordErrors([]);

    try {
      const recaptchaToken = await getRecaptchaToken('REGISTER');
      
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, recaptchaToken }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(' ¡Registrado! Usuario guardado en BD con Argon2 + reCAPTCHA verificado');
        setUsername('');
        setPassword('');
      } else {
        setMessage('Error ' + (data.error || 'Error'));
      }
    } catch (error) {
      setMessage(' Error en registro');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const recaptchaToken = await getRecaptchaToken('LOGIN');
      
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, recaptchaToken }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Login exitoso reCAPTCHA verificado');
        setUsername('');
        setPassword('');
      } else {
        setMessage('error' + (data.error || 'Error'));
      }
    } catch (error) {
      setMessage(' Error en login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto">
        <Link href="/" className="text-blue-600 hover:underline mb-4 block">
          ← Volver al inicio
        </Link>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-bold mb-4 text-gray-800">
            Autenticación Segura
          </h1>

          <div className="flex gap-2 mb-6 border-b">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 font-bold border-b-2 ${
                activeTab === 'login'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-600'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 font-bold border-b-2 ${
                activeTab === 'register'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-600'
              }`}
            >
              Registro
            </button>
          </div>

          {activeTab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block font-bold mb-2">Usuario:</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block font-bold mb-2">Contraseña:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white font-bold py-2 rounded disabled:bg-gray-400"
              >
                {loading ? 'Iniciando...' : 'Iniciar Sesión'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block font-bold mb-2">Usuario:</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block font-bold mb-2">Contraseña:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    const validation = validatePassword(e.target.value);
                    setPasswordErrors(validation.errors);
                  }}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
                {passwordErrors.length > 0 && (
                  <div className="mt-2 p-2 bg-red-100 rounded text-sm">
                    <p className="font-bold text-red-700">Contraseña débil:</p>
                    <ul className="text-red-600 ml-4">
                      {passwordErrors.map((err, i) => <li key={i}>• {err}</li>)}
                    </ul>
                  </div>
                )}
                {password && passwordErrors.length === 0 && (
                  <div className="mt-2 p-2 bg-green-100 rounded text-sm">
                    <p className="font-bold text-green-700">✓ Contraseña segura</p>
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={loading || passwordErrors.length > 0}
                className="w-full bg-green-600 text-white font-bold py-2 rounded disabled:bg-gray-400"
              >
                {loading ? 'Registrando...' : 'Registrarse'}
              </button>
            </form>
          )}

          {message && <div className="mt-4 p-3 text-center font-bold">{message}</div>}
        </div>
      </div>
    </main>
  );
}
