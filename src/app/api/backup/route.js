import { getAuthenticatedUser, isSupabaseConfigured } from '@/lib/supabase/server';
import { badRequest, json, serverError, unauthorized, unavailable } from '@/lib/server/http';
import { clearCollections, exportBackup, importBackup } from '@/lib/server/resources';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const requireAdmin = async (request) => {
  const user = await getAuthenticatedUser(request);
  return user ? null : unauthorized();
};

export async function GET(request) {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  const denied = await requireAdmin(request);
  if (denied) return denied;

  try {
    return json(await exportBackup());
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  const denied = await requireAdmin(request);
  if (denied) return denied;

  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('File backup tidak valid');
  }

  if (!body?.data) {
    return badRequest('Struktur backup tidak valid (field "data" tidak ditemukan)');
  }

  try {
    const summary = await importBackup(body);
    return json({ success: true, summary });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request) {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  const denied = await requireAdmin(request);
  if (denied) return denied;

  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('Daftar data yang akan dihapus tidak valid');
  }

  const keys = Array.isArray(body?.keys) ? body.keys : [];
  if (keys.length === 0) {
    return badRequest('Pilih minimal satu data untuk dihapus');
  }

  try {
    const tables = await clearCollections(keys);
    return json({ success: true, tables });
  } catch (error) {
    return serverError(error);
  }
}
