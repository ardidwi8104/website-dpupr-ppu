import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured } from '@/lib/supabase/server';
import { badRequest, json, serverError, unauthorized } from '@/lib/server/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const buildUser = (user) => ({
  id: user.id,
  email: user.email || '',
  name: user.user_metadata?.name || user.email || 'Admin Website PUPR PPU',
  username: 'admin-website-pupr-ppu',
  role: 'admin'
});

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('Body JSON tidak valid');
  }

  const email = String(body.email || '').trim();
  const password = String(body.password || '');

  if (!email || !password) {
    return badRequest('Email dan kata sandi wajib diisi');
  }

  // Mode lokal: Supabase belum dikonfigurasi, gunakan kredensial dari env.
  if (!isSupabaseConfigured()) {
    const adminEmail = (process.env.ADMIN_EMAIL || 'admindpuprppu@gmail.com').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'admindpuprppu123';

    if (email.toLowerCase() === adminEmail && password === adminPassword) {
      return json({
        mode: 'local',
        session: null,
        user: {
          email,
          name: 'Admin Website PUPR PPU',
          username: 'admin-website-pupr-ppu',
          role: 'admin'
        }
      });
    }

    return unauthorized('Email atau password salah');
  }

  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!anonKey) {
    return serverError(new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi'));
  }

  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data?.session || !data?.user) {
      return unauthorized('Email atau password salah');
    }

    const allowlist = (process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    if (allowlist.length > 0 && !allowlist.includes((data.user.email || '').toLowerCase())) {
      return unauthorized('Akun ini tidak terdaftar sebagai administrator');
    }

    return json({
      mode: 'supabase',
      user: buildUser(data.user),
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
