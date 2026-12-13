import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AdminHeader from '../components/AdminHeader';
import TambahDanEditBerita from '../components/TambahDanEditBerita';
import PopupBerhasil from '../components/PopupBerhasil';
import PopupKonfirmasi from '../components/PopupKonfirmasi';
import PreviewBerita from '../components/PreviewBerita';
import DaftarBerita from '../components/DaftarBerita';
import { Plus } from 'lucide-react';
import { createNews, deleteNews, listNews, updateNews } from '@/lib/services/newsService';

const ManajemenBerita = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newsData, setNewsData] = useState([]);
  
  const [previewNews, setPreviewNews] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showKonfirmasi, setShowKonfirmasi] = useState(false);
  const [konfirmasiData, setKonfirmasiData] = useState({ id: null, type: 'delete' });
  const [showBerhasil, setShowBerhasil] = useState(false);
  const [pesanBerhasil, setPesanBerhasil] = useState('');
  const [popupType, setPopupType] = useState('success');
  
  const [newNews, setNewNews] = useState({
    thumbnail: null,
    thumbnailPreview: '',
    date: new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    title: '',
    location: '',
    contentBlocks: [{ type: 'text', content: '' }],
    id: 0
  });

  const kecamatanOptions = ['Penajam', 'Sepaku', 'Waru', 'Babulu'];

  const stripHtmlTags = (html = '') => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    return (tempDiv.textContent || tempDiv.innerText || '').replace(/\s+/g, ' ').trim();
  };

  const getFirstMeaningfulText = (blocks = []) => {
    const textBlocks = blocks.filter((block) => block.type === 'text');
    for (const block of textBlocks) {
      const plainText = stripHtmlTags(block.content || '');
      if (plainText) {
        return plainText;
      }
    }
    return '';
  };

  useEffect(() => {
    if (!user) {
      router.push('/admin-website-pupr-ppu');
    }
  }, [user, router]);

  useEffect(() => {
    if (!user) return undefined;

    let isActive = true;
    listNews().then((rows) => {
      if (isActive) setNewsData(rows);
    });

    return () => {
      isActive = false;
    };
  }, [user]);

  const handlePreview = (news) => {
    const latestNews = newsData.find((item) => String(item.id) === String(news.id));
    setPreviewNews(latestNews || news);
    setShowPreview(true);
  };

  const handleThumbnailUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewNews({
          ...newNews,
          thumbnail: file,
          thumbnailPreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const addContentBlock = (type) => {
    const newBlock = { type, content: '' };
    if (type === 'image') {
      newBlock.caption = '';
    }
    setNewNews({
      ...newNews,
      contentBlocks: [...newNews.contentBlocks, newBlock]
    });
  };

  const updateContentBlock = (index, content, caption) => {
    const updatedBlocks = [...newNews.contentBlocks];
    updatedBlocks[index].content = content;
    if (caption !== undefined) {
      updatedBlocks[index].caption = caption;
    }
    setNewNews({ ...newNews, contentBlocks: updatedBlocks });
  };

  const removeContentBlock = (index) => {
    if (newNews.contentBlocks.length === 1) {
      setPesanBerhasil('Minimal harus ada 1 konten');
      setPopupType('info');
      setShowBerhasil(true);
      return;
    }
    const updatedBlocks = newNews.contentBlocks.filter((_, i) => i !== index);
    setNewNews({ ...newNews, contentBlocks: updatedBlocks });
  };

  const handleContentImageUpload = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateContentBlock(index, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDateChange = (e) => {
    const date = new Date(e.target.value);
    const formattedDate = date.toLocaleDateString('id-ID', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
    setNewNews({ ...newNews, date: formattedDate });
  };

  const handleSubmitNews = async () => {
    // Get first meaningful text for excerpt
    const plainExcerpt = getFirstMeaningfulText(newNews.contentBlocks);
    const excerpt = plainExcerpt.length > 150 ? `${plainExcerpt.substring(0, 150)}...` : plainExcerpt;

    // Format full content from text blocks
    const textContent = newNews.contentBlocks
      .filter(block => block.type === 'text')
      .map(block => block.content)
      .join('\n\n');

    // Get all images from content blocks
    const contentImages = newNews.contentBlocks
      .filter(block => block.type === 'image' && block.content)
      .map(block => block.content);

    const newsItem = {
      id: editingId || newNews.id,
      image: newNews.thumbnailPreview || '/berita/default.jpg',
      date: newNews.date,
      title: newNews.title,
      location: newNews.location || '',
      excerpt: excerpt,
      contentBlocks: newNews.contentBlocks,
      images: contentImages,
      content: textContent
    };

    try {
      if (editingId) {
        const saved = await updateNews(editingId, newsItem);
        setNewsData((prev) =>
          prev.map((news) =>
            String(news.id) === String(editingId) ? { ...news, ...saved } : news
          )
        );
        setPesanBerhasil('Berita berhasil diupdate!');
      } else {
        const itemWithId = { ...newsItem };
        const saved = await createNews(itemWithId);
        setNewsData((prev) => [saved, ...prev]);
        setPesanBerhasil('Berita berhasil ditambahkan!');
      }

      setPopupType('success');
      setShowBerhasil(true);
      resetForm();
    } catch (error) {
      setPesanBerhasil(error?.message || 'Gagal menyimpan berita.');
      setPopupType('info');
      setShowBerhasil(true);
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setNewNews({
      thumbnail: null,
      thumbnailPreview: '',
      date: new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
      title: '',
      location: '',
      contentBlocks: [{ type: 'text', content: '' }]
    });
  };

  const handleDeleteClick = (id) => {
    setKonfirmasiData({ id, type: 'delete' });
    setShowKonfirmasi(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteNews(konfirmasiData.id);
      setNewsData((prev) =>
        prev.filter((news) => String(news.id) !== String(konfirmasiData.id))
      );
      setPesanBerhasil('Berita berhasil dihapus');
      setPopupType('success');
    } catch (error) {
      setPesanBerhasil(error?.message || 'Gagal menghapus berita.');
      setPopupType('info');
    }

    setShowKonfirmasi(false);
    setShowBerhasil(true);
  };

  const handleEdit = (news) => {
    const newsToEdit = newsData.find((item) => String(item.id) === String(news.id)) || news;

    setEditingId(newsToEdit.id);

    // Ambil contentBlocks dari data, pastikan selalu array
    let contentBlocks = Array.isArray(newsToEdit.contentBlocks) ? newsToEdit.contentBlocks : [];

    // Jika kosong, buat dari field content (format lama)
    if (contentBlocks.length === 0) {
      const contentWithoutLocation = (newsToEdit.content || '').replace(/^[A-Z\s]+\.\s/, '');

      // Buat blok teks dari konten
      contentBlocks = [{ type: 'text', content: contentWithoutLocation || newsToEdit.content || '' }];

      // Tambahkan blok gambar jika ada
      if (newsToEdit.images && Array.isArray(newsToEdit.images) && newsToEdit.images.length > 0) {
        newsToEdit.images.forEach((img) => {
          contentBlocks.push({ type: 'image', content: img });
        });
      }
    }

    setNewNews({
      thumbnail: null,
      thumbnailPreview: newsToEdit.image,
      date: newsToEdit.date,
      title: newsToEdit.title,
      location: newsToEdit.location || '',
      contentBlocks: contentBlocks
    });
    setShowForm(true);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar isMobileOpen={isMobileMenuOpen} setIsMobileOpen={setIsMobileMenuOpen} />
      
      <div className="flex-1 min-w-0 animate-fadeInUp">
        <AdminHeader 
          title="Manajemen Berita" 
          subtitle="Kelola semua berita website DPUPR PPU"
          onMenuClick={() => setIsMobileMenuOpen(true)}
        />
        <div className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">Daftar Berita</h2>
            <div className="flex items-center gap-3">
              <span className="bg-[#2D3E6E] text-white px-3 sm:px-4 py-2 rounded-lg text-lg font-semibold">
                Total: {newsData.length} Berita
              </span>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center justify-center gap-2 bg-[#FBC02D] hover:bg-[#E5A910] text-[#2D3E6E] font-semibold px-3 sm:px-4 py-2 rounded-lg transition-colors text-lg"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Buat Berita Baru</span>
                <span className="sm:hidden">Tambah</span>
              </button>
            </div>
          </div>

          <DaftarBerita 
            newsData={newsData}
            onPreview={handlePreview}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />
        </div>
      </div>
      <PreviewBerita 
        isOpen={showPreview}
        news={previewNews}
        onClose={() => setShowPreview(false)}
      />
      <TambahDanEditBerita
        isOpen={showForm}
        editingId={editingId}
        newNews={newNews}
        setNewNews={setNewNews}
        onSubmit={handleSubmitNews}
        onCancel={resetForm}
        onThumbnailUpload={handleThumbnailUpload}
        onDateChange={handleDateChange}
        onAddContentBlock={addContentBlock}
        onUpdateContentBlock={updateContentBlock}
        onRemoveContentBlock={removeContentBlock}
        onContentImageUpload={handleContentImageUpload}
        kecamatanOptions={kecamatanOptions}
      />
      <PopupKonfirmasi
        isOpen={showKonfirmasi}
        title="Hapus Berita"
        message="Apakah Anda yakin ingin menghapus berita ini? Tindakan ini tidak dapat dibatalkan."
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowKonfirmasi(false)}
        confirmText="Hapus"
        cancelText="Batal"
        isDangerous={true}
      />
      <PopupBerhasil
        isOpen={showBerhasil}
        message={pesanBerhasil}
        onClose={() => setShowBerhasil(false)}
        type={popupType}
      />
    </div>
  );
};

export default ManajemenBerita;

