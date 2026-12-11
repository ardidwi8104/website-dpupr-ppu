import { getAuthenticatedUser, isSupabaseConfigured } from '@/lib/supabase/server';
import { json, unauthorized, unavailable } from '@/lib/server/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  const user = await getAuthenticatedUser(request);
  if (!user) {
    return unauthorized();
  }

  return json({
    id: user.id,
    email: user.email || '',
    name: user.user_metadata?.name || user.email || 'Admin Website PUPR PPU',
    username: 'admin-website-pupr-ppu',
    role: 'admin'
  });
}
