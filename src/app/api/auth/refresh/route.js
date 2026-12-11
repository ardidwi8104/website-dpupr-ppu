import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured } from '@/lib/supabase/server';
import { badRequest, json, serverError, unauthorized } from '@/lib/server/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return unauthorized('Mode lokal tidak memerlukan refresh token');
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('Body JSON tidak valid');
  }

  const refreshToken = String(body.refresh_token || '');
  if (!refreshToken) {
    return badRequest('Refresh token wajib diisi');
  }

  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!anonKey) {
    return serverError(new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi'));
  }

  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });

    const { data, error } = await supabase.auth.refreshSession({ refresh_token: refreshToken });
    if (error || !data?.session) {
      return unauthorized('Sesi berakhir, silakan login kembali');
    }

    return json({
      mode: 'supabase',
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at
      }
    });
  } catch (error) {
    return serverError(error);
  }
}
