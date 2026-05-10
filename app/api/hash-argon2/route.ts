import { hash } from 'argon2';

export async function POST(request: Request) {
  const { text } = await request.json();
  const hashResult = await hash(text, {
    type: 2,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
  return Response.json({ hash: hashResult });
}
