

import { applyPostChanges, isPublic, normalize, publicPost, readPosts, validatePost, verifySession, writePosts, storageErrorResponse } from '../lib/posts.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
async function authorized(request) { return verifySession(sessionToken(request)); }
async function allowedOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  const protocol = request.headers.get('x-forwarded-proto') || new URL(request.url).protocol.slice(0, -1);
  return origin === process.env.SITE_URL || origin === `${protocol}://${host}`;
}
export async function GET(request, { params }) {
  const { id } = await params;
  const url = new URL(request.url);
  const admin = await authorized(request);
  if (url.searchParams.get('all') === 'true' && !admin) return json({ error: 'Authentication required.' }, 401);
  try {
    const post = (await readPosts()).map(normalize).find(item => (item.id === id || item.slug === id) && (admin && url.searchParams.get('all') === 'true' || isPublic(item)));
    return post ? json(admin && url.searchParams.get('all') === 'true' ? post : publicPost(post)) : json({ error: 'Post not found.' }, 404);
  } catch (error) { return storageErrorResponse(error); }
}
export async function PATCH(request, context) { return update(request, context); }
export async function PUT(request, context) { return update(request, context); }
async function update(request, { params }) {
  if (!await allowedOrigin(request)) return json({ error: 'Invalid origin.' }, 403);
  if (!await authorized(request)) return json({ error: 'Authentication required.' }, 401);
  const { id } = await params;
  let payload;
  try { const raw = await request.text(); if (Buffer.byteLength(raw) > 200_000) return json({ error: 'Post too large.' }, 413); payload = JSON.parse(raw); }
  catch { return json({ error: 'Invalid JSON.' }, 400); }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return json({ error: 'Invalid post fields.' }, 400);
  let posts;
  try { posts = await readPosts(); } catch (error) { return storageErrorResponse(error); }
  const index = posts.findIndex(post => post.id === id || post.slug === id);
  if (index < 0) return json({ error: 'Post not found.' }, 404);
  const previous = posts[index];
  let record;
  try { record = applyPostChanges(previous, payload); }
  catch (error) { return json({ error: error.message }, 400); }
  const error = validatePost(record);
  if (error) return json({ error }, 400);
  if (record.slug && posts.some((post, position) => position !== index && post.slug === record.slug)) return json({ error: 'Slug already exists.' }, 409);
  posts[index] = record;
  try { await writePosts(posts); } catch (error) { return storageErrorResponse(error); }
  return json(record);
}
export async function DELETE(request, { params }) {
  if (!await allowedOrigin(request)) return json({ error: 'Invalid origin.' }, 403);
  if (!await authorized(request)) return json({ error: 'Authentication required.' }, 401);
  const { id } = await params;
  let posts;
  try { posts = await readPosts(); } catch (error) { return storageErrorResponse(error); }
  const index = posts.findIndex(post => post.id === id || post.slug === id);
  if (index < 0) return json({ error: 'Post not found.' }, 404);
  posts.splice(index, 1);
  try { await writePosts(posts); } catch (error) { return storageErrorResponse(error); }
  return json({ deleted: true });
}

function sessionToken(request){return request.headers.get('Cookie')?.match(/(?:^|; *)admin_session=([^;]+)/)?.[1]}
