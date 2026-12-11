import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AdminHeader from '../components/AdminHeader';
import { Calendar, ChevronRight, ArrowLeft } from 'lucide-react';
import { listNews } from '@/lib/services/newsService';

const ManajemenArsip = () => {
  // Always call hooks first, in the exact same order on every render
  const router = useRouter();
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newsData, setNewsData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [showBerhasil, setShowBerhasil] = useState(false);
  const [pesanBerhasil, setPesanBerhasil] = useState('');
  const [popupType, setPopupType] = useState('success');

  useEffect(() => {
    if (!user) {
      router.push('/admin-website-pupr-ppu');
    }
  }, [user, router]);

  useEffect(() => {
    if (!user) return;

    let isActive = true;
    listNews().then((rows) => {
      if (isActive) setNewsData(rows);
    });

    return () => {
      isActive = false;
    };
  }, [user]);

  // Now safe to check user - hooks already called above
  if (!user) return null;

  const parseNewsDate = (dateString) => {
    const months = {
      'Januari': 1, 'Februari': 2, 'Maret': 3, 'April': 4,
      'Mei': 5, 'Juni': 6, 'Juli': 7, 'Agustus': 8,
      'September': 9, 'Oktober': 10, 'November': 11, 'Desember': 12
    };

    const parts = String(dateString).split(',')[1]?.trim().split(' ') || [];
    const day = parseInt(parts[0]);
    const monthName = parts[1];
    const year = parseInt(parts[2]);
    const monthNumber = months[monthName] || 1;

    return {
      day,
      monthName,
      monthNumber,
      year
    };
  };

  const getMonthsList = () => {
    const monthsMap = new Map();

    newsData.forEach(item => {
      const dateObj = parseNewsDate(item.date);
      const monthKey = `${dateObj.monthNumber}-${dateObj.year}`;

      if (!monthsMap.has(monthKey)) {
        monthsMap.set(monthKey, {
          monthName: dateObj.monthName,
          monthNumber: dateObj.monthNumber,
          year: dateObj.year,
          monthKey: monthKey,
          count: 0
        });
      }
      monthsMap.get(monthKey).count += 1;
    });

    return Array.from(monthsMap.values()).sort((a, b) => {
      const dateA = new Date(a.year, a.monthNumber - 1);
      const dateB = new Date(b.year, b.monthNumber - 1);
      return dateB - dateA;
    });
  };

  const monthsList = getMonthsList();

  const getArticlesForMonth = (monthKey) => {
    return newsData.filter(item => {
      const dateObj = parseNewsDate(item.date);
      return `${dateObj.monthNumber}-${dateObj.year}` === monthKey;
    }).sort((a, b) => {
      const dateA = new Date(parseNewsDate(a.date).year, parseNewsDate(a.date).monthNumber - 1, parseNewsDate(a.date).day);
      const dateB = new Date(parseNewsDate(b.date).year, parseNewsDate(b.date).monthNumber - 1, parseNewsDate(b.date).day);
      return dateB - dateA;
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar isMobileOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
      
      <div className="flex-1 min-w-0">
        <AdminHeader 
          title="Manajemen Arsip Berita" 
          subtitle="Lihat berita berdasarkan bulan dan tahun" 
          onMenuClick={() => setIsMobileMenuOpen(true)}
        />
        <div className="p-4 sm:p-6">
          {selectedMonth === null ? (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Arsip Berita</h2>
              {monthsList.length === 0 ? (
                <div className="bg-white rounded-xl shadow-md p-6 sm:p-8 text-center">
                  <Calendar className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-sm sm:text-base text-gray-500">Belum ada berita yang diarsipkan</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {monthsList.map((month) => (
                    <button
                      key={month.monthKey}
                      onClick={() => setSelectedMonth(month.monthKey)}
                      className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg hover:scale-105 transition-all text-left"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-[#2C3A66]">
                            {month.monthName} {month.year}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {month.count} artikel
                          </p>
                        </div>
                        <Calendar className="w-8 h-8 text-[#E8C84E]" />
                      </div>
                      <div className="flex items-center gap-2 text-[#2C3A66] font-semibold">
                        Lihat Detail <ChevronRight className="w-4 h-4" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <button
                onClick={() => setSelectedMonth(null)}
                className="flex items-center gap-2 text-[#2C3A66] font-semibold mb-6 hover:text-[#1B2345]"
              >
                <ArrowLeft className="w-5 h-5" /> Kembali ke Arsip
              </button>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Berita {monthsList.find(m => m.monthKey === selectedMonth)?.monthName} {monthsList.find(m => m.monthKey === selectedMonth)?.year}
                </h2>
              </div>

              <div>
                {(monthsList.find(m => m.monthKey === selectedMonth) || {}).articles || newsData.filter(item => {
                  const dateObj = parseNewsDate(item.date);
                  return `${dateObj.monthNumber}-${dateObj.year}` === selectedMonth;
                }).sort((a, b) => {
                  const dateA = new Date(parseNewsDate(a.date).year, parseNewsDate(a.date).monthNumber - 1, parseNewsDate(a.date).day);
                  const dateB = new Date(parseNewsDate(b.date).year, parseNewsDate(b.date).monthNumber - 1, parseNewsDate(b.date).day);
                  return dateB - dateA;
                }).map((article) => (
                  <div key={article.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="flex flex-col sm:flex-row">
                      <div className="w-full sm:w-40 h-40 flex-shrink-0">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-4 sm:p-6">
                        <div className="flex items-center gap-2 text-gray-500 mb-2 text-xs sm:text-sm">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                          {article.date}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm line-clamp-2 mb-3">
                          {article.excerpt}
                        </p>
                        <span className="inline-block px-2 sm:px-3 py-1 bg-[#E8C84E] text-[#2C3A66] text-xs font-semibold rounded-full">
                          {article.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManajemenArsip;
