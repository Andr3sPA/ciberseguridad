import { PrismaClient } from '@prisma/client';
import { hash } from 'argon2';

const prisma = new PrismaClient();

function validatePassword(pwd: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (pwd.length < 8) errors.push('Mínimo 8 caracteres');
  if (!/[A-Z]/.test(pwd)) errors.push('Al menos 1 mayúscula');
  if (!/[0-9]/.test(pwd)) errors.push('Al menos 1 número');
  if (!/[!@#$%^&*]/.test(pwd)) errors.push('Al menos 1 carácter especial');
  return { valid: errors.length === 0, errors };
}

export async function POST(request: Request) {
  try {
    const { username, password, recaptchaToken } = await request.json();

    if (!username || !password) {
      return Response.json(
        { error: 'Usuario y contraseña requeridos' },
        { status: 400 }
      );
    }

    // Validar contraseña
    const pwdValidation = validatePassword(password);
    if (!pwdValidation.valid) {
      return Response.json(
        { error: 'Contraseña débil: ' + pwdValidation.errors.join(', ') },
        { status: 400 }
      );
    }

    // Verificar si usuario ya existe
    const existing = await prisma.user.findUnique({
      where: { username },
    });

    if (existing) {
      return Response.json(
        { error: 'Usuario ya existe' },
        { status: 400 }
      );
    }

    // Hash de contraseña con Argon2
    const hashedPassword = await hash(password, {
      type: 2,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    });

    // Crear usuario en la BD
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
      },
    });

    return Response.json(
      {
        message: 'Usuario registrado exitosamente',
        user: { id: user.id, username: user.username },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Register error:', error);
    return Response.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}
