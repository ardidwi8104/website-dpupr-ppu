import { getSupabaseAdmin } from '@/lib/supabase/server';
import { mapPengaduanRow } from '@/lib/server/mappers';

const categoryDefinitions = [
  {
    value: 'bagian-umum-sunram-keuangan',
    label: 'Bagian Umum, Sunram, dan Keuangan',
    prefix: 'UMUM',
    fields: ['judulPengaduan', 'isiPengaduan'],
  },
  {
    value: 'upt-lab-alat-berat',
    label: 'UPT Laboratorium dan Alat Berat',
    prefix: 'LAB',
    fields: ['judulPengaduan', 'isiPengaduan'],
  },
  {
    value: 'bina-konstruksi',
    label: 'Bina Konstruksi',
    prefix: 'BK',
    fields: ['judulPengaduan', 'isiPengaduan'],
  },
  {
    value: 'cipta-karya',
    label: 'Cipta Karya',
    prefix: 'CK',
    fields: ['judulPengaduan', 'isiPengaduan'],
  },
  {
    value: 'tata-ruang',
    label: 'Tata Ruang',
    prefix: 'TR',
    fields: ['judulPengaduan', 'isiPengaduan'],
  },
  {
    value: 'psda',
    label: 'PSDA',
    prefix: 'PSDA',
    fields: ['judulPengaduan', 'isiPengaduan'],
  },
  {
    value: 'bina-marga',
    label: 'Bina Marga',
    prefix: 'BM',
    fields: ['judulPengaduan', 'isiPengaduan'],
  },
];

export const getPengaduanCategories = () => categoryDefinitions;

export const getPengaduanCategoryByValue = (value) =>
  categoryDefinitions.find((cat) => cat.value === value);

export const trackPengaduanByCode = async (code) => {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('pengaduan_reports')
    .select('*')
    .ilike('ticket_code', code)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return mapPengaduanRow(data);
};

export const getPengaduanCategoryRows = async (categoryValue) => {
  const category = getPengaduanCategoryByValue(categoryValue);
  if (!category) return [];

  const rows = await trackPengaduanByCode(categoryValue);
  return rows ? [rows] : [];
};

export const getPengaduanSummary = async () => {
  const counts = {};
  for (const cat of categoryDefinitions) {
    counts[cat.value] = 0;
  }
  return counts;
};
