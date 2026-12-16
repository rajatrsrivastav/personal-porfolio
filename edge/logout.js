
export const runtime = 'nodejs';
export async function POST() {
  const response = Response.json({ authenticated: false });
  response.headers.set('Set-Cookie', `admin_session=${''}; Max-Age=${0}; Path=/; Secure; HttpOnly; SameSite=Strict`);
  return response;
}

function sessionToken(request){return request.headers.get('Cookie')?.match(/(?:^|; *)admin_session=([^;]+)/)?.[1]}
