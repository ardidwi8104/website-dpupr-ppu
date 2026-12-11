import { isSupabaseConfigured } from '@/lib/supabase/server';
import { json, serverError, unavailable } from '@/lib/server/http';
import { listLayananRequests } from '@/lib/server/resources';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const maskPhone = (phone = '') => {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 6) return '••••';
  return `${digits.slice(0, 4)}••••${digits.slice(-3)}`;
};

/**
 * Endpoint publik untuk halaman tracking layanan.
 * Hanya mengembalikan field yang aman ditampilkan (tanpa alamat & isi lampiran).
 */
export async function GET() {
  if (!isSupabaseConfigured()) {
    return unavailable();
  }

  try {
    const requests = await listLayananRequests();

    const safeRows = requests.map((item) => ({
      id: item.id,
      createdAt: item.createdAt,
      nama: item.nama,
      instansi: item.instansi,
      nomorHp: maskPhone(item.nomorHp),
      keperluan: item.keperluan,
      status: item.status,
      adminNote: item.adminNote,
      assignedFormLink: item.assignedFormLink,
      hasBukti: Boolean(item.buktiFileData)
    }));

    return json(safeRows);
  } catch (error) {
    return serverError(error);
  }
}
