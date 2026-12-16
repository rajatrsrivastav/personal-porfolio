

import { verifySession } from '../lib/posts.js';
export const runtime = 'nodejs';
export async function GET(request) {
  const token = sessionToken(request);
  if (verifySession(token)) return Response.json({ authenticated: true }, { headers: { 'Cache-Control': 'no-store' } });
  const response = Response.json({ error: 'Session expired. Please sign in.' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  response.headers.set('Set-Cookie', `admin_session=${''}; Max-Age=${0}; Path=/; Secure; HttpOnly; SameSite=Strict`);
  return response;
}

function sessionToken(request){return request.headers.get('Cookie')?.match(/(?:^|; *)admin_session=([^;]+)/)?.[1]}
