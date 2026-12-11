import { createClient } from '@supabase/supabase-js';

/**
 * Supabase client untuk server (service role).
 * Jangan pernah import file ini dari komponen client.
 */
export const isSupabaseConfigured = () =>
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

let adminClient = null;

export const getSupabaseAdmin = () => {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY.');
  }

  if (!adminClient) {
    adminClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );
  }

  return adminClient;
};

export const getBearerToken = (request) => {
  const header = request.headers.get('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : '';
};

/**
 * Validasi access token Supabase. Mengembalikan user atau null.
 */
export const getAuthenticatedUser = async (request) => {
  const token = getBearerToken(request);
  if (!token || !isSupabaseConfigured()) {
    return null;
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return null;
    }

    const allowlist = (process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean);

    if (allowlist.length > 0 && !allowlist.includes((data.user.email || '').toLowerCase())) {
      return null;
    }

    return data.user;
  } catch (error) {
    console.error('Gagal memvalidasi token Supabase:', error);
    return null;
  }
};
