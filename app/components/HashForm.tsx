'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';

const formSchema = z.object({
  text: z.string().min(1, 'El texto es requerido'),
  method: z.enum(['md5', 'argon2'], {
    errorMap: () => ({ message: 'Selecciona un método' }),
  }),
});

export default function HashForm() {
  const [hash, setHash] = useState('');
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: '',
      method: 'md5',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const endpoint = values.method === 'md5' ? '/api/hash-md5' : '/api/hash-argon2';
      const res = await fetch(endpoint, {
        method: 'POST',
        body: JSON.stringify({ text: values.text }),
      });
      const data = await res.json();
      setHash(data.hash);
      toast.success('Hash generado correctamente');
    } catch (error) {
      toast.error('Error al generar el hash');
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto p-4">
      <div>
        <label className="block text-sm font-medium mb-2">Texto a hashear</label>
        <input
          type="text"
          placeholder="Escribe algo..."
          {...form.register('text')}
          className="w-full px-3 py-2 border rounded-md"
        />
        {form.formState.errors.text && (
          <p className="text-red-500 text-sm mt-1">{form.formState.errors.text.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Método de hash</label>
        <select
          {...form.register('method')}
          className="w-full px-3 py-2 border rounded-md"
        >
          <option value="md5">MD5 (Inseguro)</option>
          <option value="argon2">Argon2id (Seguro)</option>
        </select>
        {form.formState.errors.method && (
          <p className="text-red-500 text-sm mt-1">{form.formState.errors.method.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Generar Hash
      </button>

      {hash && (
        <div className="mt-6 p-3 bg-gray-100 rounded-md border-2 border-blue-500">
          <p className="text-sm font-medium mb-2 text-black">Resultado:</p>
          <p className="break-all font-mono text-sm bg-white p-3 rounded border border-gray-300 text-black">{hash}</p>
        </div>
      )}
    </form>
  );
}
