import { isSupabaseConfigured } from '@/lib/supabase/server';
import { badRequest, json, notFound, serverError, unavailable } from '@/lib/server/http';
import { trackPengaduan } from '@/lib/server/resources';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  const { searchParams } = new URL(request.url);
  const code = (searchParams.get('code') || '').trim();

  if (!code) {
    return badRequest('Kode tiket wajib diisi');
  }

  try {
    const report = await trackPengaduan(code);
    if (!report) {
      return notFound('Kode tiket tidak ditemukan');
    }
    return json(report);
  } catch (error) {
    return serverError(error);
  }
}
