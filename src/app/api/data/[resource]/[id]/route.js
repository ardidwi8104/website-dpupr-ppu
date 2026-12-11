import { getAuthenticatedUser, isSupabaseConfigured } from '@/lib/supabase/server';
import { badRequest, json, notFound, serverError, unauthorized, unavailable } from '@/lib/server/http';
import {
  RESOURCES,
  deleteGuestEntry,
  deleteLayananRequestRow,
  deleteNews,
  deletePage,
  deletePengaduanRow,
  updateGuestEntry,
  updateLayananRequestRow,
  updateNews,
  updatePage,
  updatePengaduanRow
} from '@/lib/server/resources';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function PATCH(request, { params }) {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  const user = await getAuthenticatedUser(request);
  if (!user) {
    return unauthorized();
  }

  const { resource, id } = await params;
  const legacyId = Number(id);

  if (!Number.isFinite(legacyId)) {
    return badRequest('ID tidak valid');
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('Body JSON tidak valid');
  }

  const actor = user.email || 'Admin';

  try {
    switch (resource) {
      case RESOURCES.news: {
        const result = await updateNews(legacyId, body);
        return result ? json(result) : notFound('Berita tidak ditemukan');
      }

      case RESOURCES.pages: {
        const result = await updatePage(legacyId, body);
        return result ? json(result) : notFound('Halaman tidak ditemukan');
      }

      case RESOURCES.guestBook: {
        const result = await updateGuestEntry(legacyId, body);
        return result ? json(result) : notFound('Data buku tamu tidak ditemukan');
      }

      case RESOURCES.layanan: {
        const result = await updateLayananRequestRow(legacyId, body, body.actor || actor);
        return result ? json(result) : notFound('Permohonan tidak ditemukan');
      }

      case RESOURCES.pengaduan: {
        const result = await updatePengaduanRow(legacyId, body, body.actor || actor);
        return result ? json(result) : notFound('Pengaduan tidak ditemukan');
      }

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

export async function DELETE(request, { params }) {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  const user = await getAuthenticatedUser(request);
  if (!user) {
    return unauthorized();
  }

  const { resource, id } = await params;
  const legacyId = Number(id);

  if (!Number.isFinite(legacyId)) {
    return badRequest('ID tidak valid');
  }

  try {
    switch (resource) {
      case RESOURCES.news:
        await deleteNews(legacyId);
        break;
      case RESOURCES.pages:
        await deletePage(legacyId);
        break;
      case RESOURCES.guestBook:
        await deleteGuestEntry(legacyId);
        break;
      case RESOURCES.layanan:
        await deleteLayananRequestRow(legacyId);
        break;
      case RESOURCES.pengaduan:
        await deletePengaduanRow(legacyId);
        break;
      default:
        return notFound('Resource tidak dikenal');
    }

    return json({ success: true });
  } catch (error) {
    return serverError(error);
  }
}
