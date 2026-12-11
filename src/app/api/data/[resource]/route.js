import { getAuthenticatedUser, isSupabaseConfigured } from '@/lib/supabase/server';
import { badRequest, json, notFound, serverError, unauthorized } from '@/lib/server/http';
import {
  RESOURCES,
  createGuestEntry,
  createLayananRequestRow,
  createNews,
  createPage,
  createPengaduanRow,
  getStats,
  listGuestBook,
  listLayananRequests,
  listNews,
  listPages,
  listPengaduan
} from '@/lib/server/resources';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PUBLIC_WRITE_RESOURCES = new Set([
  RESOURCES.guestBook,
  RESOURCES.layanan,
  RESOURCES.pengaduan
]);

const requireAdmin = async (request) => {
  const user = await getAuthenticatedUser(request);
  if (!user) {
    return unauthorized();
  }
  return null;
};

export async function GET(request, { params }) {
  if (!isSupabaseConfigured()) {
    return json({ data: [], count: 0 }, 200);
  }

  const { resource } = await params;
  const { searchParams } = new URL(request.url);

  try {
    if (resource === 'stats') {
      const denied = await requireAdmin(request);
      if (denied) return denied;
      return json(await getStats());
    }

    switch (resource) {
      case RESOURCES.news:
        return json(await listNews());

      case RESOURCES.pages:
        return json(await listPages());

      case RESOURCES.guestBook: {
        const denied = await requireAdmin(request);
        if (denied) return denied;
        return json(await listGuestBook());
      }

      case RESOURCES.layanan: {
        const denied = await requireAdmin(request);
        if (denied) return denied;
        return json(await listLayananRequests());
      }

      case RESOURCES.pengaduan: {
        const denied = await requireAdmin(request);
        if (denied) return denied;
        return json(await listPengaduan(searchParams.get('category')));
      }

      default:
        return notFound('Resource tidak dikenal');
    }
  } catch (error) {
    if (error.status === 400) {
      return badRequest(error.message);
    }
    return serverError(error);
  }
}

export async function POST(request, { params }) {
  if (!isSupabaseConfigured()) {
    return json({ success: false, error: 'Backend Supabase belum dikonfigurasi' }, 503);
  }

  const { resource } = await params;

  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('Body JSON tidak valid');
  }

  try {
    if (!PUBLIC_WRITE_RESOURCES.has(resource)) {
      const denied = await requireAdmin(request);
      if (denied) return denied;
    }

    switch (resource) {
      case RESOURCES.news:
        return json(await createNews(body), 201);

      case RESOURCES.pages:
        return json(await createPage(body), 201);

      case RESOURCES.guestBook:
        return json(await createGuestEntry(body), 201);

      case RESOURCES.layanan:
        return json(await createLayananRequestRow(body), 201);

      case RESOURCES.pengaduan:
        return json(await createPengaduanRow(body), 201);

      default:
        return notFound('Resource tidak dikenal');
    }
  } catch (error) {
    if (error.status === 400) {
      return badRequest(error.message);
    }
    if (error.code === '23505') {
      return json({ error: 'Data dengan kunci yang sama sudah ada' }, 409);
    }
    return serverError(error);
  }
}
