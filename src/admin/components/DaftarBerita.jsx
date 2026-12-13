import { Eye, Edit, Trash2, Calendar } from 'lucide-react';

const DaftarBerita = ({ newsData, onPreview, onEdit, onDelete }) => {
  // Helper function to strip HTML tags from text
  const stripHtmlTags = (html = '') => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  };

  const getNewsTextContent = (news) => {
    const textBlocks = news.contentBlocks?.filter((block) => block.type === 'text') || [];
    for (const block of textBlocks) {
      const cleanText = stripHtmlTags(block.content || '');
      if (cleanText) {
        return cleanText;
      }
    }
    return stripHtmlTags(news.excerpt || news.content || '');
  };

  const getNewsImageBlocks = (news) => {
    return news.contentBlocks?.filter((block) => block.type === 'image' && block.content) || [];
  };

  const renderContentImage = (imageBlocks) => {
    if (imageBlocks.length === 0) return <span className="text-lg text-[#9CA3AF]">-</span>;
    return (
      <div className="flex flex-wrap gap-1.5">
        {imageBlocks.slice(0, 3).map((block, index) => (
          <img
            key={index}
            src={block.content}
            alt={`Gambar ${index + 1}`}
            className="w-10 h-10 object-cover rounded border border-[#E2E8F0]"
          />
        ))}
        {imageBlocks.length > 3 && (
          <span className="text-lg text-[#6B7280] flex items-center justify-center w-10 h-10 rounded border border-[#E2E8F0]">
            +{imageBlocks.length - 3}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
          <thead className="bg-[#F8FAFC] border-b-2 border-[#E2E8F0]">
            <tr>
              <th className="px-6 py-4 text-left text-lg font-bold text-[#374151] uppercase tracking-wider">
                Thumbnail
              </th>
              <th className="px-6 py-4 text-left text-lg font-bold text-[#374151] uppercase tracking-wider">
                Tanggal
              </th>
              <th className="px-6 py-4 text-left text-lg font-bold text-[#374151] uppercase tracking-wider">
                Lokasi
              </th>
              <th className="px-6 py-4 text-left text-lg font-bold text-[#374151] uppercase tracking-wider">
                Judul
              </th>
              <th className="px-6 py-4 text-left text-lg font-bold text-[#374151] uppercase tracking-wider">
                Konten Teks
              </th>
              <th className="px-6 py-4 text-center text-lg font-bold text-[#374151] uppercase tracking-wider">
                Konten Gambar
              </th>
              <th className="px-6 py-4 text-center text-lg font-bold text-[#374151] uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {newsData.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-8 text-center text-[#6B7280]">
                  Belum ada berita.
                </td>
              </tr>
            ) : (
              newsData.map((news) => (
                <tr key={news.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-6 py-4">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-24 h-20 object-cover rounded-lg shadow-sm"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-lg text-[#374151] whitespace-nowrap flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                      {news.date || '-'}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-lg text-[#374151] whitespace-nowrap">
                      {news.location || '-'}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <h3 className="font-semibold text-[#111827] line-clamp-2">
                        {news.title}
                      </h3>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-lg text-[#4B5563] line-clamp-3 max-w-md text-justify">
                      {getNewsTextContent(news) || '-'}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    {renderContentImage(getNewsImageBlocks(news))}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onPreview(news)}
                        className="p-2 bg-[#2D3E6E] hover:bg-[#1E2B4D] text-white rounded-lg transition-colors"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEdit(news)}
                        className="p-2 bg-[#FBC02D] hover:bg-[#E5A910] text-[#2D3E6E] rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(news.id)}
                        className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DaftarBerita;

