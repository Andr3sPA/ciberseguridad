import MD5 from 'crypto-js/md5';

export async function POST(request: Request) {
  const { text } = await request.json();
  const hash = MD5(text).toString();
  return Response.json({ hash });
}
