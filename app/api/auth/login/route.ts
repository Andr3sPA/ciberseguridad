import { PrismaClient } from '@prisma/client';
import { verify } from 'argon2';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { username, password, recaptchaToken } = await request.json();

    if (!username || !password) {
      return Response.json(
        { error: 'Usuario y contraseña requeridos' },
        { status: 400 }
      );
    }

    // Buscar usuario en la BD
    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      return Response.json(
        { error: 'Usuario o contraseña incorrectos' },
        { status: 401 }
      );
    }

    // Verificar contraseña hasheada con Argon2
    const isValid = await verify(user.password, password);

    if (!isValid) {
      return Response.json(
        { error: 'Usuario o contraseña incorrectos' },
        { status: 401 }
      );
    }

    return Response.json(
      {
        message: 'Login exitoso',
        user: { id: user.id, username: user.username },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return Response.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}
